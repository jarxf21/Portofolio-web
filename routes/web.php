<?php

use Illuminate\Support\Facades\Route;

use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Landing', [
        'projects' => \App\Models\Project::latest()->take(3)->get(),
    ]);
});

Route::get('/projects', function () {
    return Inertia::render('Projects', [
        'projects' => \App\Models\Project::all(),
    ]);
});

