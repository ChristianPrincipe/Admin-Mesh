protected $routeMiddleware = [
    // ... other middleware
    'auth.api' => \App\Http\Middleware\AuthenticateApi::class,
];