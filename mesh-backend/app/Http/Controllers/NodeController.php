<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Node;
use App\Events\NodeUpdated;

class NodeController extends Controller
{
    public function index() {
        return response()->json(Node::all());
    }

    public function store(Request $request) {
        $node = Node::updateOrCreate(
            ['node_id' => $request->node_id],
            $request->only(['status','battery','lat','lng'])
        );

        // Broadcast event to dashboard (optional)
        event(new NodeUpdated($node));

        return response()->json($node);
    }
}
