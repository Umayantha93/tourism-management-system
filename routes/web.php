<?php

use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\DriverController as AdminDriverController;
use App\Http\Controllers\Admin\LedgerController as AdminLedgerController;
use App\Http\Controllers\Admin\LocationController as AdminLocationController;
use App\Http\Controllers\Admin\MessageController as AdminMessageController;
use App\Http\Controllers\Admin\OfferController as AdminOfferController;
use App\Http\Controllers\Admin\PackageController as AdminPackageController;
use App\Http\Controllers\Admin\ReviewController as AdminReviewController;
use App\Http\Controllers\Admin\TourController as AdminTourController;
use App\Http\Controllers\Auth\RegistrationController;
use App\Http\Controllers\Auth\SessionController;
use App\Http\Controllers\Customer\BookingController as CustomerBookingController;
use App\Http\Controllers\Customer\DashboardController as CustomerDashboardController;
use App\Http\Controllers\Customer\ExperienceController as CustomerExperienceController;
use App\Http\Controllers\Customer\MessageController as CustomerMessageController;
use App\Http\Controllers\Driver\DashboardController as DriverDashboardController;
use App\Http\Controllers\Driver\LedgerController as DriverLedgerController;
use App\Http\Controllers\Driver\TurnController as DriverTurnController;
use App\Http\Controllers\Web\CheckoutController;
use App\Http\Controllers\Web\DriverDirectoryController;
use App\Http\Controllers\Web\HomeController;
use App\Http\Controllers\Web\LocationController;
use App\Http\Controllers\Web\PackageController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/locations', [LocationController::class, 'index'])->name('locations.index');
Route::get('/locations/{location:slug}', [LocationController::class, 'show'])->name('locations.show');
Route::get('/packages', [PackageController::class, 'index'])->name('packages.index');
Route::get('/packages/{package:slug}', [PackageController::class, 'show'])->name('packages.show');
Route::get('/packages/{package:slug}/checkout', [CheckoutController::class, 'create'])->name('checkout.show');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
Route::get('/drivers', DriverDirectoryController::class)->name('drivers.index');

Route::middleware('guest')->group(function () {
    Route::get('/login', [SessionController::class, 'create'])->name('login');
    Route::post('/login', [SessionController::class, 'store'])->middleware('throttle:10,1');
    Route::get('/register', [RegistrationController::class, 'create'])->name('register');
    Route::post('/register', [RegistrationController::class, 'store']);
});

Route::post('/logout', [SessionController::class, 'destroy'])->middleware('auth')->name('logout');

Route::middleware(['auth', 'role:customer'])->prefix('customer')->name('customer.')->group(function () {
    Route::get('/', CustomerDashboardController::class)->name('dashboard');
    Route::get('/bookings', [CustomerBookingController::class, 'index'])->name('bookings');
    Route::get('/messages', [CustomerMessageController::class, 'index'])->name('messages.index');
    Route::post('/messages', [CustomerMessageController::class, 'store'])->name('messages.store');
    Route::get('/messages/{thread}', [CustomerMessageController::class, 'show'])->name('messages.show');
    Route::post('/messages/{thread}', [CustomerMessageController::class, 'reply'])->name('messages.reply');
    Route::get('/experiences', [CustomerExperienceController::class, 'index'])->name('experiences.index');
    Route::get('/experiences/create', [CustomerExperienceController::class, 'create'])->name('experiences.create');
    Route::post('/experiences', [CustomerExperienceController::class, 'store'])->name('experiences.store');
});

Route::middleware(['auth', 'role:driver'])->prefix('driver')->name('driver.')->group(function () {
    Route::get('/', DriverDashboardController::class)->name('dashboard');
    Route::get('/turns', DriverTurnController::class)->name('turns');
    Route::get('/ledger', DriverLedgerController::class)->name('ledger');
});

Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', AdminDashboardController::class)->name('dashboard');

    Route::get('/drivers', [AdminDriverController::class, 'index'])->name('drivers.index');
    Route::post('/drivers', [AdminDriverController::class, 'store'])->name('drivers.store');
    Route::post('/drivers/{driver}', [AdminDriverController::class, 'update'])->name('drivers.update');
    Route::delete('/drivers/{driver}', [AdminDriverController::class, 'destroy'])->name('drivers.destroy');

    Route::get('/locations', [AdminLocationController::class, 'index'])->name('locations.index');
    Route::post('/locations', [AdminLocationController::class, 'store'])->name('locations.store');
    Route::post('/locations/{location}', [AdminLocationController::class, 'update'])->name('locations.update');
    Route::delete('/locations/{location}', [AdminLocationController::class, 'destroy'])->name('locations.destroy');

    Route::get('/packages', [AdminPackageController::class, 'index'])->name('packages.index');
    Route::post('/packages', [AdminPackageController::class, 'store'])->name('packages.store');
    Route::post('/packages/{package}', [AdminPackageController::class, 'update'])->name('packages.update');
    Route::delete('/packages/{package}', [AdminPackageController::class, 'destroy'])->name('packages.destroy');

    Route::get('/offers', [AdminOfferController::class, 'index'])->name('offers.index');
    Route::post('/offers', [AdminOfferController::class, 'store'])->name('offers.store');
    Route::post('/offers/{offer}', [AdminOfferController::class, 'update'])->name('offers.update');
    Route::delete('/offers/{offer}', [AdminOfferController::class, 'destroy'])->name('offers.destroy');

    Route::get('/tours', [AdminTourController::class, 'index'])->name('tours.index');
    Route::post('/tours', [AdminTourController::class, 'store'])->name('tours.store');
    Route::get('/tours/{tour}', [AdminTourController::class, 'show'])->name('tours.show');
    Route::post('/tours/{tour}', [AdminTourController::class, 'update'])->name('tours.update');
    Route::delete('/tours/{tour}', [AdminTourController::class, 'destroy'])->name('tours.destroy');
    Route::post('/tours/{tour}/turns', [AdminTourController::class, 'assign'])->name('tours.assign');
    Route::post('/turns/{assignment}', [AdminTourController::class, 'updateTurn'])->name('turns.update');

    Route::get('/ledger', [AdminLedgerController::class, 'index'])->name('ledger.index');
    Route::post('/payouts', [AdminLedgerController::class, 'store'])->name('payouts.store');

    Route::get('/reviews', [AdminReviewController::class, 'index'])->name('reviews.index');
    Route::post('/reviews/{experience}', [AdminReviewController::class, 'update'])->name('reviews.update');

    Route::get('/messages', [AdminMessageController::class, 'index'])->name('messages.index');
    Route::get('/messages/{thread}', [AdminMessageController::class, 'show'])->name('messages.show');
    Route::post('/messages/{thread}', [AdminMessageController::class, 'reply'])->name('messages.reply');
});
