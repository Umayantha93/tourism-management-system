<?php

namespace Tests\Feature;

use App\Actions\CalculatePackagePrice;
use App\Enums\OfferType;
use App\Enums\UserRole;
use App\Models\Driver;
use App\Models\Location;
use App\Models\Offer;
use App\Models\Package;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TourismOperationsTest extends TestCase
{
    use RefreshDatabase;

    public function test_active_offers_change_the_package_price(): void
    {
        $package = $this->package('1000.00');

        Offer::query()->create([
            'package_id' => $package->id,
            'name' => 'Spring',
            'type' => OfferType::Percentage,
            'value' => '20.00',
            'starts_at' => now()->subDay(),
            'ends_at' => now()->addDay(),
            'is_active' => true,
        ]);

        $price = app(CalculatePackagePrice::class)->handle($package->fresh());

        $this->assertSame('1000.00', $price->basePrice);
        $this->assertSame('200.00', $price->discountAmount);
        $this->assertSame('800.00', $price->discountedPrice);
        $this->assertSame('20% OFF', $price->offerLabel);
        $this->assertTrue($package->fresh()->has_active_offer);
        $this->assertSame('800.00', $package->fresh()->discounted_price);
    }

    public function test_fixed_offer_renders_a_dollar_banner(): void
    {
        $package = $this->package('890.00');

        $package->offers()->create([
            'name' => 'Weekday',
            'type' => OfferType::Fixed,
            'value' => '50.00',
            'starts_at' => now()->subDay(),
            'ends_at' => now()->addDay(),
            'is_active' => true,
        ]);

        $price = app(CalculatePackagePrice::class)->handle($package->fresh());

        $this->assertSame('50.00', $price->discountAmount);
        $this->assertSame('840.00', $price->discountedPrice);
        $this->assertSame('-$50 OFF', $price->offerLabel);
    }

    public function test_checkout_prefills_the_date_and_guests_from_the_home_booking(): void
    {
        $this->withoutVite();

        $package = $this->package('800.00');
        $date = now()->addDays(12)->toDateString();

        $this->get('/packages/'.$package->slug.'/checkout?travel_date='.$date.'&guests=3')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('Checkout/Show')
                ->where('prefill.travel_date', $date)
                ->where('prefill.guests', 3));
    }

    public function test_guest_checkout_registers_a_customer_and_records_payment(): void
    {
        $package = $this->package('800.00');
        $package->offers()->create([
            'name' => 'Spring',
            'type' => OfferType::Percentage,
            'value' => '20.00',
            'starts_at' => now()->subDay(),
            'ends_at' => now()->addWeek(),
            'is_active' => true,
        ]);

        $this->post(route('checkout.store'), [
            'package_id' => $package->id,
            'guests' => 2,
            'travel_date' => now()->addWeek()->toDateString(),
            'payment_method' => 'card',
            'name' => 'New Guest',
            'email' => 'guest@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertRedirect(route('customer.bookings'));

        $this->assertAuthenticated();
        $this->assertDatabaseHas('users', [
            'email' => 'guest@example.com',
            'role' => UserRole::Customer->value,
        ]);
        $this->assertDatabaseHas('bookings', [
            'total_price' => '1280.00',
            'discount_amount' => '320.00',
        ]);
        $this->assertDatabaseCount('payments', 1);
    }

    public function test_checkout_adds_selected_activities_and_records_the_stay(): void
    {
        $package = $this->package('800.00');
        $activity = $package->activities()->create([
            'name' => 'Elephant bathing',
            'summary' => 'A morning in the river.',
            'price' => '25.00',
            'sort_order' => 1,
        ]);
        $stay = $package->stays()->create([
            'name' => 'Habarana Lodge',
            'summary' => 'Garden rooms between the rock and the park.',
            'discount_percent' => 10,
            'sort_order' => 1,
        ]);
        $other = $this->package('100.00');
        $foreign = $other->activities()->create([
            'name' => 'Other climb',
            'summary' => 'Not on this package.',
            'price' => '10.00',
            'sort_order' => 1,
        ]);

        $this->post(route('checkout.store'), [
            'package_id' => $package->id,
            'guests' => 2,
            'travel_date' => now()->addWeek()->toDateString(),
            'payment_method' => 'card',
            'activity_ids' => [$foreign->id],
            'name' => 'New Guest',
            'email' => 'addons@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertSessionHasErrors('activity_ids');

        $this->post(route('checkout.store'), [
            'package_id' => $package->id,
            'guests' => 2,
            'travel_date' => now()->addWeek()->toDateString(),
            'payment_method' => 'card',
            'activity_ids' => [$activity->id],
            'stay_id' => $stay->id,
            'name' => 'New Guest',
            'email' => 'addons@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertRedirect(route('customer.bookings'));

        $this->assertDatabaseHas('bookings', [
            'total_price' => '1650.00',
            'stay_name' => 'Habarana Lodge',
            'stay_discount_percent' => 10,
        ]);
    }

    public function test_driver_payout_is_rejected_when_it_exceeds_the_balance(): void
    {
        $admin = User::factory()->create(['role' => UserRole::Admin]);
        $driverUser = User::factory()->create(['role' => UserRole::Driver]);
        $driver = Driver::query()->create([
            'user_id' => $driverUser->id,
            'balance' => '100.00',
            'rating_avg' => '0.00',
            'rating_count' => 0,
            'is_active' => true,
        ]);

        $this->actingAs($admin)->post(route('admin.payouts.store'), [
            'driver_id' => $driver->id,
            'amount' => '150',
            'note' => 'Too much',
        ])->assertSessionHasErrors('amount');

        $this->assertSame('100.00', $driver->fresh()->balance);

        $this->actingAs($admin)->post(route('admin.payouts.store'), [
            'driver_id' => $driver->id,
            'amount' => '40',
            'note' => 'Week settle',
        ])->assertRedirect();

        $driver->refresh();
        $this->assertSame('60.00', (string) $driver->balance);
        $this->assertDatabaseHas('driver_ledger_entries', [
            'driver_id' => $driver->id,
            'type' => 'payout',
            'amount' => '40.00',
            'balance_after' => '60.00',
        ]);
    }

    private function package(string $price): Package
    {
        $location = Location::query()->create([
            'name' => 'Test Coast',
            'slug' => 'test-coast-'.str()->random(4),
            'region' => 'Coast',
            'country' => 'Italy',
            'summary' => 'A test destination.',
            'description' => 'Used by the booking tests.',
            'is_published' => true,
        ]);

        return $location->packages()->create([
            'name' => 'Test Week',
            'slug' => 'test-week-'.str()->random(4),
            'summary' => 'A test package.',
            'description' => 'Used by the booking tests.',
            'duration_days' => 5,
            'base_price' => $price,
            'inclusions' => ['Breakfast'],
            'max_guests' => 8,
            'is_published' => true,
        ]);
    }
}
