<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $user = User::factory()->create([
            'name' => 'Raharison Hasina',
            'email' => 'raharisonmiharififalianahasina@gmail.com',
            'bio' => 'Full-stack developer building modern web applications.',
            'location' => 'Paris, France',
            'linkedin' => 'https://linkedin.com/in/testuser',
            'github' => 'https://github.com/testuser',
            'avatar' => '/images/avatar.jpg',
        ]);

        $user->projects()->createMany([
            [
                'title' => 'Portfolio',
                'description' => 'Personal portfolio built with Laravel and React.',
                'role' => 'Developer',
                'status' => 'completed',
                'technologies' => ['Laravel', 'React', 'TypeScript'],
            ],
        ]);

        $user->skills()->createMany([
            [
                'name' => 'Laravel',
                'level' => 'expert',
                'proficiency' => 92,
                'icon' => '⚡',
                'is_visible' => true,
            ],
            [
                'name' => 'React',
                'level' => 'advanced',
                'proficiency' => 78,
                'icon' => '⚛️',
                'is_visible' => true,
            ],
            [
                'name' => 'TypeScript',
                'level' => 'advanced',
                'proficiency' => 75,
                'icon' => '📘',
                'is_visible' => true,
            ],
            [
                'name' => 'PostgreSQL',
                'level' => 'intermediate',
                'proficiency' => 58,
                'icon' => '🐘',
                'is_visible' => true,
            ],
        ]);

        $user->experiences()->createMany([
            [
                'company' => 'Acme Corp',
                'description' => 'Built and maintained web applications.',
                'start_date' => '2022-01-01',
                'technologies' => ['Laravel', 'Vue'],
            ],
        ]);
    }
}
