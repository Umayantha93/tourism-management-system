<?php

namespace Database\Seeders;

use App\Enums\OfferType;
use App\Models\Location;
use App\Models\Package;
use Database\Seeders\Support\Photos;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        $galle = $this->location('Galle', 'galle', 'Southern Province', 'Sri Lanka', 'Fort walls, ramparts at dusk, and a coast road that takes its time.', 'A week between the Dutch fort, a quiet bay, and a driver who knows which monsoon showers are worth waiting out.', Photos::GALLE, [
            Photos::GALLE_STREET,
            Photos::GALLE,
            Photos::MIRISSA,
        ]);

        $this->location('Mirissa', 'mirissa', 'Southern Province', 'Sri Lanka', 'A wide bay, Coconut Tree Hill, and a coast that stays close to the water.', 'Mornings on the sand, a short climb to the palms, and a driver who knows when the whales are worth the early boat.', Photos::MIRISSA, [
            Photos::MIRISSA,
            Photos::MIRISSA_BAY,
            Photos::MIRISSA_COCONUT,
        ]);

        $kandy = $this->location('Kandy', 'kandy', 'Central Province', 'Sri Lanka', 'The lake, early temple hours, and tea country just beyond the city.', 'Neighborhood walks before the coaches arrive, a morning at the Temple of the Tooth, and evenings left open on purpose.', Photos::KANDY, [
            Photos::KANDY,
            Photos::KANDY_LAKE,
            Photos::KANDY_VIEW,
        ]);

        $ella = $this->location('Ella', 'ella', 'Uva Province', 'Sri Lanka', 'Tea hills, the gap, and a train that earns the slow timetable.', 'A hill-country stay built around weather windows: the Nine Arch view, short walks, and a driver who knows when the road is clearer than the rail.', Photos::ELLA, [
            Photos::ELLA,
            Photos::ELLA_TRAIN,
            Photos::TEA_HILLS,
        ]);

        $sigiriya = $this->location('Sigiriya', 'sigiriya', 'North Central Province', 'Sri Lanka', 'The lion rock, village tanks, and one unhurried climb.', 'A compact cultural stay: the fortress in the cool hours, a village lunch, and a last morning with nowhere to be.', Photos::SIGIRIYA, [
            Photos::SIGIRIYA,
            Photos::ELEPHANTS,
            Photos::SIGIRIYA_AERIAL,
        ]);

        $fort = $this->package($galle, [
            'name' => 'Fort & Coast',
            'slug' => 'fort-and-coast',
            'summary' => 'Seven nights between the Galle ramparts, a bay swim, and a boat that waits.',
            'description' => 'A small-group southern week. Prices are in US dollars. The driver handles the coast road and leaves the evenings unscheduled.',
            'days' => 7,
            'price' => '2480.00',
            'guests' => 8,
            'images' => [Photos::GALLE, Photos::MIRISSA, Photos::GALLE_STREET],
            'inclusions' => ['Galle fort hotel, breakfast included', 'Private coast transfer', 'Rampart walk with a guide', 'One boat afternoon'],
            'sights' => [
                ['name' => 'Unawatuna', 'summary' => 'A bay swim a short ride from the ramparts.'],
                ['name' => 'Jungle Beach', 'summary' => 'A smaller cove when the fort feels crowded.'],
                ['name' => 'Mirissa', 'summary' => 'Whales in season, and a longer hop down the coast.'],
            ],
            'activities' => [
                ['name' => 'Rampart walk at dusk', 'summary' => 'A guide for the walls when the light drops.', 'price' => '30.00'],
                ['name' => 'Coast boat', 'summary' => 'An afternoon on the water. The jetty is confirmed the evening before.', 'price' => '55.00'],
            ],
            'stays' => [
                ['name' => 'Fort House', 'summary' => 'Rooms inside the Dutch walls, breakfast in the courtyard.', 'discount_percent' => 12],
                ['name' => 'Unawatuna Bay Inn', 'summary' => 'A short ride to the swim, quiet after the day boats leave.', 'discount_percent' => 8],
            ],
        ]);

        $this->package($kandy, [
            'name' => 'Temple Mornings',
            'slug' => 'temple-mornings',
            'summary' => 'Six days of early temple hours, lake walks, and open afternoons.',
            'description' => 'Built for people who would rather walk the lake than join a coach. The driver handles the longer hops into the tea hills.',
            'days' => 6,
            'price' => '1860.00',
            'guests' => 6,
            'images' => [Photos::KANDY, Photos::KANDY_LAKE, Photos::TEA_HILLS],
            'inclusions' => ['Kandy guesthouse', 'Temple of the Tooth morning', 'Private hill transfer', 'Tea appointment'],
            'sights' => [
                ['name' => 'Peradeniya', 'summary' => 'The botanical gardens on a slow afternoon.'],
                ['name' => 'Hanthana', 'summary' => 'Hills above the lake, before the coaches take the road.'],
                ['name' => 'Lake loop', 'summary' => 'The walk around the water in the early hour.'],
            ],
            'activities' => [
                ['name' => 'Temple dawn visit', 'summary' => 'Early hours at the Temple of the Tooth with a guide.', 'price' => '35.00'],
                ['name' => 'Tea appointment', 'summary' => 'A short tasting in the hills beyond the city.', 'price' => '20.00'],
            ],
            'stays' => [
                ['name' => 'Lake House', 'summary' => 'Rooms facing the water.', 'discount_percent' => 10],
                ['name' => 'Hanthana Bungalow', 'summary' => 'A quieter night above the city.', 'discount_percent' => 8],
            ],
        ]);

        $this->package($ella, [
            'name' => 'Hill Country Line',
            'slug' => 'hill-country-line',
            'summary' => 'Eight days of tea hills, the gap, and a driver who watches the weather.',
            'description' => 'Lodges sit close to the walks. Hiking days stay flexible when the cloud drops onto the road. Prices are in US dollars.',
            'days' => 8,
            'price' => '3240.00',
            'guests' => 10,
            'images' => [Photos::ELLA, Photos::ELLA_TRAIN, Photos::TEA_HILLS],
            'inclusions' => ['Ella lodge nights', 'Hill transfers', 'Nine Arch morning', 'Weather buffer day'],
            'sights' => [
                ['name' => "Little Adam's Peak", 'summary' => 'A short walk above the town.'],
                ['name' => 'Ravana Falls', 'summary' => 'A stop on the way in, when the road is clear.'],
                ['name' => "Lipton's Seat", 'summary' => 'A longer morning when the cloud lifts.'],
            ],
            'activities' => [
                ['name' => 'Nine Arch morning', 'summary' => 'Timed before the train fills the bridge.', 'price' => '15.00'],
                ['name' => 'Tea factory walk', 'summary' => 'The hills behind the lodge.', 'price' => '25.00'],
            ],
            'stays' => [
                ['name' => 'Ella Gap Lodge', 'summary' => 'Close to the walks, with dinner when the cloud drops.', 'discount_percent' => 10],
                ['name' => 'Ravana View', 'summary' => 'A simpler room on the road into town.', 'discount_percent' => 8],
            ],
        ]);

        $rock = $this->package($sigiriya, [
            'name' => 'Rock & Village',
            'slug' => 'rock-and-village',
            'summary' => 'Five days at the lion rock, with one village day in the tanks.',
            'description' => 'A short cultural trip with a clear shape: two fortress mornings, one village day, and a last breakfast in the garden. Prices are in US dollars.',
            'days' => 5,
            'price' => '890.00',
            'guests' => 8,
            'images' => [Photos::SIGIRIYA, Photos::ELEPHANTS, Photos::SIGIRIYA_AERIAL],
            'inclusions' => ['Garden stay breakfasts', 'Sigiriya early climb', 'Village tank visit', 'Airport transfer'],
            'sights' => [
                ['name' => 'Habarana', 'summary' => 'Elephants can be seen at the tanks and the forest edge.'],
                ['name' => 'Pidurangala', 'summary' => 'A quieter rock with a view back to the fortress.'],
                ['name' => 'Minneriya', 'summary' => 'The gathering, when the season brings the herds onto the grass.'],
            ],
            'activities' => [
                ['name' => 'Elephant bathing', 'summary' => 'A morning in the river at Habarana, with the mahouts.', 'price' => '45.00'],
                ['name' => 'Village lunch', 'summary' => 'A home meal after the tank walk.', 'price' => '25.00'],
                ['name' => 'Pidurangala sunrise', 'summary' => 'The short climb before the fortress opens.', 'price' => '20.00'],
            ],
            'stays' => [
                ['name' => 'Habarana Lodge', 'summary' => 'Garden rooms between the rock and the park.', 'discount_percent' => 10],
                ['name' => 'Sigiriya Village', 'summary' => 'A quiet stay under the rock.', 'discount_percent' => 8],
            ],
        ]);

        $fort->offers()->create([
            'name' => 'South coast season',
            'type' => OfferType::Percentage,
            'value' => '20.00',
            'starts_at' => now()->subDays(3)->startOfDay(),
            'ends_at' => now()->addDays(45)->endOfDay(),
            'is_active' => true,
        ]);

        $rock->offers()->create([
            'name' => 'Weekday climb',
            'type' => OfferType::Fixed,
            'value' => '50.00',
            'starts_at' => now()->subDay()->startOfDay(),
            'ends_at' => now()->addDays(30)->endOfDay(),
            'is_active' => true,
        ]);

        Package::query()->where('slug', 'temple-mornings')->firstOrFail()->offers()->create([
            'name' => 'Late monsoon',
            'type' => OfferType::Percentage,
            'value' => '15.00',
            'starts_at' => now()->subMonths(3)->startOfDay(),
            'ends_at' => now()->subDays(12)->endOfDay(),
            'is_active' => true,
        ]);
    }

    /**
     * @param  array<int, string>  $images
     */
    private function location(string $name, string $slug, string $region, string $country, string $summary, string $description, string $cover, array $images): Location
    {
        $location = Location::query()->create([
            'name' => $name,
            'slug' => $slug,
            'region' => $region,
            'country' => $country,
            'summary' => $summary,
            'description' => $description,
            'cover_image' => $cover,
            'is_published' => true,
        ]);

        foreach ($images as $index => $path) {
            $location->images()->create([
                'path' => $path,
                'caption' => null,
                'sort_order' => $index + 1,
            ]);
        }

        return $location;
    }

    /**
     * @param  array{
     *     name: string,
     *     slug: string,
     *     summary: string,
     *     description: string,
     *     days: int,
     *     price: string,
     *     guests: int,
     *     images: array<int, string>,
     *     inclusions: array<int, string>,
     *     sights: array<int, array{name: string, summary: string}>,
     *     activities: array<int, array{name: string, summary: string, price: string}>,
     *     stays: array<int, array{name: string, summary: string, discount_percent: int}>
     * }  $details
     */
    private function package(Location $location, array $details): Package
    {
        $package = $location->packages()->create([
            'name' => $details['name'],
            'slug' => $details['slug'],
            'summary' => $details['summary'],
            'description' => $details['description'],
            'duration_days' => $details['days'],
            'base_price' => $details['price'],
            'cover_image' => $details['images'][0] ?? null,
            'inclusions' => $details['inclusions'],
            'max_guests' => $details['guests'],
            'is_published' => true,
        ]);

        foreach ($details['images'] as $index => $path) {
            $package->images()->create([
                'path' => $path,
                'sort_order' => $index,
            ]);
        }

        foreach ($details['sights'] as $index => $sight) {
            $package->sights()->create([
                'name' => $sight['name'],
                'summary' => $sight['summary'],
                'sort_order' => $index + 1,
            ]);
        }

        foreach ($details['activities'] as $index => $activity) {
            $package->activities()->create([
                'name' => $activity['name'],
                'summary' => $activity['summary'],
                'price' => $activity['price'],
                'sort_order' => $index + 1,
            ]);
        }

        foreach ($details['stays'] as $index => $stay) {
            $package->stays()->create([
                'name' => $stay['name'],
                'summary' => $stay['summary'],
                'discount_percent' => $stay['discount_percent'],
                'sort_order' => $index + 1,
            ]);
        }

        return $package;
    }
}
