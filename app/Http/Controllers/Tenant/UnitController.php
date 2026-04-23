<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Http\Resources\UnitResource;
use App\Services\UnitService;
use Inertia\Inertia;

class UnitController extends Controller
{
    protected $unitService;

    public function __construct(UnitService $unitService)
    {
        $this->unitService = $unitService;
    }

    public function index()
    {
        $unit = $this->unitService->getTenantUnit(auth()->id());

        return Inertia::render('Tenant/UnitInfo/Index', [
            'unit' => $unit ? new UnitResource($unit) : null,
        ]);
    }
}
