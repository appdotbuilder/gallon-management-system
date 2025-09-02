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
        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['employee', 'admin_utama', 'admin_gudang', 'admin_administrasi'])
                  ->default('employee')
                  ->after('email');
            $table->string('employee_id')->nullable()->unique()->after('role');
            
            // Index for role queries
            $table->index('role');
            $table->index('employee_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex(['role']);
            $table->dropIndex(['employee_id']);
            $table->dropColumn(['role', 'employee_id']);
        });
    }
};