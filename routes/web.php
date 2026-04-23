<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Tenant\BookingController;
use App\Http\Controllers\Tenant\HelpdeskController as TenantHelpdeskController;
use App\Http\Controllers\Tenant\PaymentController;
use App\Http\Controllers\Admin\FinanceController as AdminFinanceController;
use App\Http\Controllers\Admin\HelpdeskController as AdminHelpdeskController;
use App\Models\RoomType;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'roomTypes' => RoomType::all(),
    ]);
});

Route::get('/about', function () {
    return Inertia::render('Tenant/About');
})->name('about');

// Admin Dashboard - Protected
Route::get('/dashboard', function () {
    return Inertia::render('Admin/Dashboard');
})->middleware(['auth', 'verified', 'role:admin'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Admin routes
    Route::prefix('admin')->name('admin.')->middleware('role:admin')->group(function () {
        Route::get('/finance', [AdminFinanceController::class, 'index'])->name('finance');
        Route::post('/finance/{id}/approve', [AdminFinanceController::class, 'approve'])->name('finance.approve');
        Route::post('/finance/{id}/reject', [AdminFinanceController::class, 'reject'])->name('finance.reject');
        Route::post('/finance/{id}/update', [AdminFinanceController::class, 'update'])->name('finance.update');
        
        Route::get('/helpdesk', [AdminHelpdeskController::class, 'index'])->name('helpdesk');
        Route::post('/helpdesk/{id}/status', [AdminHelpdeskController::class, 'updateStatus'])->name('helpdesk.status');
        
        Route::get('/rooms', [App\Http\Controllers\Admin\RoomController::class, 'index'])->name('rooms');
        Route::post('/rooms/{id}', [App\Http\Controllers\Admin\RoomController::class, 'update'])->name('rooms.update');
        
        // Dynamic stats for operational dashboard
        Route::get('/api/v1/dashboard-stats', [App\Http\Controllers\Admin\AdminDashboardController::class, 'stats'])->name('dashboard.stats');
        Route::post('/api/v1/manual-entry', [App\Http\Controllers\Admin\AdminDashboardController::class, 'storeManual'])->name('dashboard.manual_entry');
    });
    
    // Tenant routes
    Route::prefix('tenant')->name('tenant.')->middleware('role:tenant')->group(function () {
        Route::get('/dashboard', function () { return Inertia::render('Tenant/Dashboard'); })->name('dashboard');
        Route::redirect('/collection', '/tenant/catalog');
        Route::get('/catalog', [BookingController::class, 'catalog'])->name('catalog');
        Route::get('/booking', [BookingController::class, 'create'])->name('booking');
        Route::post('/booking', [BookingController::class, 'store'])->name('booking.store');
        
        Route::get('/helpdesk', [TenantHelpdeskController::class, 'index'])->name('helpdesk');
        Route::post('/helpdesk', [TenantHelpdeskController::class, 'store'])->name('helpdesk.store');
        
        Route::get('/finance', [PaymentController::class, 'index'])->name('finance');
        Route::get('/unit-info', function () { return Inertia::render('Tenant/UnitInfo/Index'); })->name('unit_info');
        
        Route::get('/payment/{id}', [PaymentController::class, 'checkout'])->name('payment.checkout');
        Route::post('/payment/{id}/receipt', [PaymentController::class, 'uploadReceipt'])->name('payment.receipt');
    });
});

require __DIR__.'/auth.php';
