<?php

namespace App\Models;

use Database\Factories\BlockedTimeFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BlockedTime extends Model
{
    /** @use HasFactory<BlockedTimeFactory> */
    use HasFactory;

    use HasUuids;

    protected $fillable = ['doctor_id', 'starts_at', 'ends_at', 'reason'];

    /**
     * @return BelongsTo<Doctor, $this>
     */
    public function doctor(): BelongsTo
    {
        return $this->belongsTo(Doctor::class);
    }
}
