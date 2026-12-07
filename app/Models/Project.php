<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
class Project extends Model
{
    /** @use HasFactory<\Database\Factories\ProjectFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'client',
        'role',
        'start_date',
        'end_date',
        'status',
        'github_url',
        'live_url',
        'cover_image',
        'presentation_video',
        'technologies',
    ];

    protected $casts = [
        'start_date'   => 'date',
        'end_date'     => 'date',
        'technologies' => 'array',        // JSON → tableau PHP
        'status'       => 'string',
    ];

    // ==================== RELATIONS ====================

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function scopePublished($query)
    {
        return $query->where('status', '!=', 'draft');
    }

    public function scopeRecent($query)
    {
        return $query->latest('start_date');
    }
}
