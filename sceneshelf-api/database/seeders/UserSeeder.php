<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        User::firstOrCreate(
            ['email' => 'admin@pojokfilm.test'],
            [
                'name' => 'Admin Pojok Film',
                'password' => Hash::make('password123'),
                'role' => 'admin',
            ]
        );

        // Create regular user
        User::firstOrCreate(
            ['email' => 'user@pojokfilm.test'],
            [
                'name' => 'User Pojok Film',
                'password' => Hash::make('password123'),
                'role' => 'user',
            ]
        );
    }
}
