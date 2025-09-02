<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('gallon_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employee_id')->constrained()->onDelete('cascade');
            $table->integer('quantity')->comment('Number of gallons requested');
            $table->enum('status', ['pending', 'ready_for_pickup', 'completed'])->default('pending');
            $table->timestamp('input_date')->nullable()->comment('Date when request was made');
            $table->timestamp('verified_date')->nullable()->comment('Date when availability was verified');
            $table->timestamp('output_date')->nullable()->comment('Date when gallons were picked up');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('employee_id');
            $table->index('status');
            $table->index('input_date');
            $table->index('output_date');
            $table->index(['status', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('gallon_requests');
    }
};