<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Node;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create Admin User
        User::create([
            'name' => 'CDRRMO Admin',
            'email' => 'admin@cdrrmo.gov',
            'password' => Hash::make('admin123'),
        ]);

        // Create Sample Nodes
        Node::create([
            'node_id' => 'NODE-001',
            'status' => 'online',
            'battery' => 85,
            'location_lat' => 7.9047,
            'location_lng' => 125.0989,
            'last_seen' => now(),
        ]);

        Node::create([
            'node_id' => 'NODE-002',
            'status' => 'emergency',
            'battery' => 23,
            'location_lat' => 7.9156,
            'location_lng' => 125.1050,
            'has_distress_signal' => true,
            'last_seen' => now(),
        ]);

        Node::create([
            'node_id' => 'NODE-003',
            'status' => 'offline',
            'battery' => 0,
            'location_lat' => 7.8900,
            'location_lng' => 125.0800,
            'last_seen' => now()->subHours(2),
        ]);

        Node::create([
            'node_id' => 'NODE-004',
            'status' => 'online',
            'battery' => 67,
            'location_lat' => 7.9200,
            'location_lng' => 125.1150,
            'last_seen' => now(),
        ]);

        Node::create([
            'node_id' => 'NODE-005',
            'status' => 'online',
            'battery' => 12,
            'location_lat' => 7.8850,
            'location_lng' => 125.0950,
            'last_seen' => now(),
        ]);

        $this->command->info('✅ Admin user created!');
        $this->command->info('✅ Sample nodes created!');
        $this->command->info('📧 Email: admin@cdrrmo.gov');
        $this->command->info('🔑 Password: admin123');
    }
}