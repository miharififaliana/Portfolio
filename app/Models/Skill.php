<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Skill extends Model
{
    /** @use HasFactory<\Database\Factories\SkillFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'level',
        'proficiency',
        'icon',
        'is_visible',
    ];

    protected $casts = [
        'is_visible' => 'boolean',
        'proficiency' => 'integer',
    ];

    // ==================== RELATIONS ====================

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function scopeVisible($query)
    {
        return $query->where('is_visible', true);
    }

    public function scopeByLevel($query)
    {
        return $query->orderByDesc('proficiency')->orderBy('name');
    }
}
