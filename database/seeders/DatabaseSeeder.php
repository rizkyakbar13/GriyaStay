<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Add Admin User
        User::factory()->create([
            'name' => 'Admin Griya',
            'email' => 'admin@griyastay.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
        ]);

        // Add Tenant User
        User::factory()->create([
            'name' => 'Rizky Akbar',
            'email' => 'tenant@griyastay.com',
            'password' => bcrypt('password'),
            'role' => 'tenant',
        ]);

        // Add Room Types
        $melati = \App\Models\RoomType::create([
            'name' => 'Tipe Melati',
            'base_price' => 1500000,
            'features_json' => [
                'Air Conditioner (AC)',
                'Fast Wi-Fi',
                'Private Workdesk',
                'Single Bed',
            ],
        ]);

        $mawar = \App\Models\RoomType::create([
            'name' => 'Tipe Mawar',
            'base_price' => 2200000,
            'features_json' => [
                'En-suite Bathroom & Water Heater',
                'Smart TV (Netflix Ready)',
                'Queen Size Bed & Mini Fridge',
                'Air Conditioner (AC)',
                'Fast Wi-Fi',
            ],
        ]);

        // Add Rooms
        \App\Models\Room::create(['room_type_id' => $melati->id, 'room_number' => 'Melati 01', 'status' => 'empty']);
        \App\Models\Room::create(['room_type_id' => $melati->id, 'room_number' => 'Melati 02', 'status' => 'empty']);
        \App\Models\Room::create(['room_type_id' => $mawar->id, 'room_number' => 'Mawar 01', 'status' => 'empty']);
        \App\Models\Room::create(['room_type_id' => $mawar->id, 'room_number' => 'Mawar 02', 'status' => 'empty']);
    }
}
