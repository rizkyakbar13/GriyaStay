<?php

namespace Database\Seeders;

use App\Models\HelpdeskTicket;
use App\Models\User;
use Illuminate\Database\Seeder;

class HelpdeskSeeder extends Seeder
{
    public function run(): void
    {
        $tenant = User::where('role', 'tenant')->first();
        
        if ($tenant) {
            HelpdeskTicket::create([
                'user_id' => $tenant->id,
                'title' => 'AC Not Cooling',
                'description' => 'The AC in my room (Melati 02) is not blowing cold air since yesterday.',
                'room_number' => 'Melati 02',
                'status' => 'pending',
            ]);

            HelpdeskTicket::create([
                'user_id' => $tenant->id,
                'title' => 'WiFi Connection Issues',
                'description' => 'The wifi signal is very weak and keeps disconnecting.',
                'room_number' => 'Melati 02',
                'status' => 'in_progress',
            ]);
        }
    }
}
