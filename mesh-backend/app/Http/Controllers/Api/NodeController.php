<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Node;
use Illuminate\Http\Request;

class NodeController extends Controller
{
    public function index()
    {
        $nodes = Node::all();
        return response()->json([
            'success' => true,
            'data' => $nodes
        ]);
    }

    public function show($id)
    {
        $node = Node::with(['messages', 'emergencies'])->findOrFail($id);
        return response()->json([
            'success' => true,
            'data' => $node
        ]);
    }
}