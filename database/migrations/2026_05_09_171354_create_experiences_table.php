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
        Schema::create('experiences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            
            $table->string('company');
            $table->string('company_logo')->nullable();
            $table->text('description');
            $table->json('technologies')->nullable(); // ["Laravel", "Vue", "MySQL"]
            
            $table->date('start_date');
            $table->date('end_date')->nullable();     // null = poste actuel
            $table->boolean('is_current')->default(false);
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('experiences');
    }
};
