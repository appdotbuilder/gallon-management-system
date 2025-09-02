<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Carbon\Carbon;

/**
 * App\Models\Employee
 *
 * @property int $id
 * @property string $employee_id
 * @property string $name
 * @property string $department
 * @property string $grade
 * @property string $location
 * @property int $monthly_quota
 * @property int $remaining_quota
 * @property \Illuminate\Support\Carbon|null $quota_reset_date
 * @property string $status
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \Illuminate\Database\Eloquent\Collection<int, \App\Models\GallonRequest> $gallonRequests
 * @property-read int|null $gallon_requests_count
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Employee newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Employee newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Employee query()
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereDepartment($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereEmployeeId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereGrade($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereLocation($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereMonthlyQuota($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereQuotaResetDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereRemainingQuota($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Employee active()
 * @method static \Database\Factories\EmployeeFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class Employee extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'employee_id',
        'name',
        'department',
        'grade',
        'location',
        'monthly_quota',
        'remaining_quota',
        'quota_reset_date',
        'status',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'quota_reset_date' => 'datetime',
        'monthly_quota' => 'integer',
        'remaining_quota' => 'integer',
    ];

    /**
     * Grade quota mapping.
     *
     * @var array<string, int>
     */
    const GRADE_QUOTAS = [
        'G7' => 24,
        'G8' => 24,
        'G9' => 12,
        'G10' => 10,
        'G11' => 7,
        'G12' => 7,
        'G13' => 7,
    ];

    /**
     * Get the gallon requests for the employee.
     */
    public function gallonRequests(): HasMany
    {
        return $this->hasMany(GallonRequest::class);
    }

    /**
     * Scope a query to only include active employees.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Set monthly quota based on grade.
     */
    public function setMonthlyQuotaByGrade(): void
    {
        $this->monthly_quota = self::GRADE_QUOTAS[$this->grade] ?? 0;
    }

    /**
     * Check if quota needs reset and reset if necessary.
     */
    public function resetQuotaIfNeeded(): void
    {
        $now = Carbon::now();
        $lastReset = $this->quota_reset_date ? Carbon::parse($this->quota_reset_date) : null;
        
        if (!$lastReset || $lastReset->month !== $now->month || $lastReset->year !== $now->year) {
            $this->remaining_quota = $this->monthly_quota;
            $this->update(['quota_reset_date' => $now->startOfMonth()]);
        }
    }

    /**
     * Check if employee has enough quota.
     */
    public function hasQuota(int $quantity): bool
    {
        $this->resetQuotaIfNeeded();
        return $this->remaining_quota >= $quantity;
    }

    /**
     * Reduce quota by the specified amount.
     */
    public function reduceQuota(int $quantity): bool
    {
        if (!$this->hasQuota($quantity)) {
            return false;
        }
        
        $this->remaining_quota -= $quantity;
        $this->save();
        
        return true;
    }
}