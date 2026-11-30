<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Inertia\Inertia;

class PortfolioController extends Controller
{
    public function index() {
        $user = User::with([
            'projects' => fn($q) => $q->published()->recent(),
            'skills'   => fn($q) => $q->visible()->byLevel(),
            'experiences' => fn($q) => $q->ordered(),
        ])
        ->firstOrFail();
        return Inertia::render('client/portfolio/home', [
            'portfolio' => [
                'user'        => $this->formatUser($user),
                'projects'    => $user->projects,
                'skills'      => $this->formatSkills($user->skills),
                'experiences' => $user->experiences,
            ],
        ]);
    }

    /**
     * Formater les données utilisateur pour le frontend (clean & sécurisé)
     */
    private function formatUser(User $user): array
    {
        return [
            'name'         => $user->name,
            'bio'          => $user->bio,
            'avatar_url'   => $user->avatar,
            'location'     => $user->location,
            'availability' => $user->availability?->format('Y-m-d'),
            'email'        => $user->email,
            'linkedin'     => $user->linkedin,
            'github'       => $user->github,
        ];
    }

    /**
     * @param  \Illuminate\Support\Collection<int, \App\Models\Skill>  $skills
     * @return list<array<string, mixed>>
     */
    private function formatSkills($skills): array
    {
        return $skills->map(fn ($skill) => [
            'id'          => $skill->id,
            'name'        => $skill->name,
            'proficiency' => (int) $skill->proficiency,
            'level_label' => $skill->level,
            'icon'        => $skill->icon,
        ])->values()->all();
    }
}
