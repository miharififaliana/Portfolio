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
                'cover_image' => '/images/projects/portfolio-cover.jpg',
                'presentation_video' => '/videos/projects/portfolio-presentation.mp4',
                'technologies' => ['Laravel', 'React', 'TypeScript'],
            ],
            [
                'title' => 'BangooShop',
                'description' => 'Boutique en ligne complète : catalogue, panier et paiement.',
                'client' => 'Bangoo',
                'role' => 'Full-stack Developer',
                'start_date' => '2024-02-01',
                'end_date' => '2024-07-31',
                'status' => 'completed',
                'cover_image' => '/images/projects/bangoo-shop-cover.jpg',
                'presentation_video' => '/videos/projects/bangoo-shop.mp4',
                'technologies' => ['Laravel', 'React', 'TypeScript'],
            ],
            [
                'title' => 'TaskFlow',
                'description' => 'Application de gestion de tâches en équipe avec suivi du temps.',
                'role' => 'Full-stack Developer',
                'start_date' => '2023-09-01',
                'end_date' => '2024-01-15',
                'status' => 'completed',
                'cover_image' => '/images/projects/task-flow-cover.jpg',
                'presentation_video' => '/videos/projects/task-flow.mp4',
                'technologies' => ['Laravel', 'Vue'],
            ],
            [
                'title' => 'Weatheria',
                'description' => 'Application météo en temps réel avec prévisions sur 7 jours.',
                'role' => 'Frontend Developer',
                'start_date' => '2023-04-01',
                'end_date' => '2023-06-30',
                'status' => 'completed',
                'cover_image' => '/images/projects/weatheria-cover.jpg',
                'presentation_video' => '/videos/projects/weatheria.mp4',
                'technologies' => ['React', 'TypeScript'],
            ],
            [
                'title' => 'DevNotes',
                'description' => 'Éditeur de notes Markdown avec recherche et synchronisation.',
                'role' => 'Frontend Developer',
                'start_date' => '2025-01-10',
                'end_date' => '2025-03-20',
                'status' => 'completed',
                'cover_image' => '/images/projects/dev-notes-cover.jpg',
                'presentation_video' => '/videos/projects/dev-notes.mp4',
                'technologies' => ['Next.js', 'TypeScript'],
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
