<?php

namespace Database\Factories;

use App\Models\Skill;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Skill>
 */
class SkillFactory extends Factory
{
    protected $model = Skill::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $proficiency = fake()->numberBetween(40, 98);
        $level = match (true) {
            $proficiency >= 85 => 'expert',
            $proficiency >= 70 => 'advanced',
            $proficiency >= 50 => 'intermediate',
            default => 'beginner',
        };

        return [
            'user_id' => User::factory(),
            'name' => fake()->randomElement(['Laravel', 'React', 'TypeScript', 'PostgreSQL', 'Docker']),
            'level' => $level,
            'proficiency' => $proficiency,
            'icon' => null,
            'is_visible' => true,
        ];
    }
}
