<?php

namespace Database\Seeders;

use App\Models\Feature;
use App\Models\Package;
use App\Models\User;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Djordje Arsenovic',
            'is_admin' => true,
            'email' => 'dj.arsenovic@gmail.com',
            'password' => Hash::make('hydra_007'),
        ]);

        User::factory()->create([
            'name' => 'Test user',
            'email' => 'test_user@test.com',
            'password' => Hash::make('hydra_007'),
        ]);

        Feature::create([
            'image' => 'https://img.icons8.com/m_rounded/512/plus.png',
            'route_name' => 'feature1.index',
            'name' => 'Calculate Sum',
            'description' => 'Calculate Sum of two numbers',
            'required_credits' => 1,
            'active' => true,
        ]);

        Feature::create([
            'image' => 'https://img.icons8.com/m_rounded/512/minus.png',
            'route_name' => 'feature2.index',
            'name' => 'Calculate Subtraction',
            'description' => 'Calculate Subtraction of two numbers',
            'required_credits' => 3,
            'active' => true,
        ]);

        Package::create([
            'name' => 'Steel Package',
            'price' => 5,
            'credits' => 20,
        ]);

        Package::create([
            'name' => 'Silver Package',
            'price' => 20,
            'credits' => 100,
        ]);

        Package::create([
            'name' => 'Gold Package',
            'price' => 50,
            'credits' => 500,
        ]);
    }
}
