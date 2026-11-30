<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Niveau numérique (0–100) pour les barres de progression côté portfolio.
     */
    public function up(): void
    {
        Schema::table('skills', function (Blueprint $table) {
            $table->unsignedTinyInteger('proficiency')
                ->default(50)
                ->after('level')
                ->comment('Skill level 0-100 for progress bars');
        });

        $map = [
            'expert' => 92,
            'advanced' => 78,
            'intermediate' => 58,
            'beginner' => 35,
        ];

        foreach ($map as $level => $proficiency) {
            DB::table('skills')
                ->where('level', $level)
                ->update(['proficiency' => $proficiency]);
        }
    }

    public function down(): void
    {
        Schema::table('skills', function (Blueprint $table) {
            $table->dropColumn('proficiency');
        });
    }
};
