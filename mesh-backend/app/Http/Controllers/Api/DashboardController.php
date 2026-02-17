<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Node;
use App\Models\Emergency;
use App\Models\Message;
use App\Models\Rescuer;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats()
    {
        $totalNodes = Node::count();
        $onlineNodes = Node::where('status', 'online')->count();
        $emergencyNodes = Node::where('status', 'emergency')
            ->orWhere('has_distress_signal', true)
            ->count();
        $lowBattery = Node::where('battery', '<', 20)->count();
        $activeEmergencies = Emergency::where('status', 'active')->count();
        $totalMessages = Message::count();
        $distressMessages = Message::where('type', 'distress')->count();
        $availableRescuers = Rescuer::where('status', 'available')->count();

        return response()->json([
            'success' => true,
            'data' => [
                'total_nodes' => $totalNodes,
                'online_nodes' => $onlineNodes,
                'emergency_nodes' => $emergencyNodes,
                'low_battery' => $lowBattery,
                'active_emergencies' => $activeEmergencies,
                'total_messages' => $totalMessages,
                'distress_messages' => $distressMessages,
                'available_rescuers' => $availableRescuers,
            ]
        ]);
    }
}