<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
class Experience extends Model
{
    /** @use HasFactory<\Database\Factories\ExperienceFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'company',
        'company_logo',
        'description',
        'technologies',
        'start_date',
        'end_date',
        'is_current',
    ];

    protected $casts = [
        'start_date'   => 'date',
        'end_date'     => 'date',
        'technologies' => 'array',
        'is_current'   => 'boolean',
    ];

    // ==================== RELATIONS ====================

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function scopeOrdered($query)
    {
        return $query->orderByDesc('start_date');
    }
}
