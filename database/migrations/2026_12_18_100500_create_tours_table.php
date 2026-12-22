<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tours', function (Blueprint $table) {
            $table->id();
            $table->foreignId('package_id')->constrained()->restrictOnDelete();
            $table->string('name');
            $table->date('departs_on');
            $table->date('returns_on');
            $table->unsignedSmallInteger('capacity');
            $table->string('status')->index();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('tour_assignments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_id')->constrained()->cascadeOnDelete();
            $table->foreignId('driver_id')->constrained()->restrictOnDelete();
            $table->string('label');
            $table->dateTime('starts_at');
            $table->dateTime('ends_at');
            $table->string('status')->index();
            $table->decimal('payout_amount', 12, 2);
            $table->timestamp('credited_at')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_assignments');
        Schema::dropIfExists('tours');
    }
};
