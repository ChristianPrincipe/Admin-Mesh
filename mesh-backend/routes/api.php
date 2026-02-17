<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\NodeController;
use App\Http\Controllers\Api\EmergencyController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\RescuerController;
use App\Http\Controllers\Api\AssignmentController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\SettingsController;
use App\Http\Controllers\Api\UserController;

// Public routes
Route::post('/login', [AuthController::class, 'login']);

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    
    // Dashboard
    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
    Route::get('/dashboard/network', [DashboardController::class, 'networkOverview']);
    
    // Nodes
    Route::apiResource('nodes', NodeController::class);
    Route::get('/nodes/stats', [NodeController::class, 'stats']);
    
    // Emergencies
    Route::apiResource('emergencies', EmergencyController::class);
    Route::get('/emergencies/active', [EmergencyController::class, 'active']);
    Route::post('/emergencies/{id}/assign', [EmergencyController::class, 'assign']);
    Route::post('/emergencies/{id}/resolve', [EmergencyController::class, 'resolve']);
    
    // Messages
    Route::apiResource('messages', MessageController::class);
    Route::get('/messages/distress', [MessageController::class, 'distress']);
    Route::get('/messages/node/{nodeId}', [MessageController::class, 'byNode']);
    
    // Rescuers
    Route::apiResource('rescuers', RescuerController::class);
    Route::get('/rescuers/available', [RescuerController::class, 'available']);
    Route::post('/rescuers/{id}/location', [RescuerController::class, 'updateLocation']);
    
    // Assignments
    Route::apiResource('assignments', AssignmentController::class);
    Route::post('/assignments/{id}/complete', [AssignmentController::class, 'complete']);
    
    // Settings
    Route::get('/settings', [SettingsController::class, 'index']);
    Route::put('/settings', [SettingsController::class, 'update']);
    Route::get('/settings/notifications', [SettingsController::class, 'notifications']);
    Route::put('/settings/notifications', [SettingsController::class, 'updateNotifications']);
    
    // Users (Security)
    Route::apiResource('users', UserController::class);
    Route::get('/audit-logs', [UserController::class, 'auditLogs']);
    Route::post('/change-password', [UserController::class, 'changePassword']);
});