import React, { useState } from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    Grid,
    Chip,
    Paper,
    TextField,
    InputAdornment,
    IconButton,
    Tooltip,
    Alert
} from "@mui/material";
import {
    Search as SearchIcon,
    Refresh as RefreshIcon,
    Info as InfoIcon
} from "@mui/icons-material";
import NodeTable from "../components/NodeTable"; // IMPORT YOUR NODE TABLE

// Sample nodes data for the table
const sampleNodes = [
    { 
        id: 1, 
        node_id: 'NODE-001', 
        status: 'online', 
        battery: 85, 
        location: { lat: 7.9047, lng: 125.0989 },
        last_seen: new Date().toISOString(),
        has_distress_signal: false
    },
    { 
        id: 2, 
        node_id: 'NODE-002', 
        status: 'emergency', 
        battery: 23, 
        location: { lat: 7.9156, lng: 125.1050 },
        last_seen: new Date().toISOString(),
        has_distress_signal: true
    },
    { 
        id: 3, 
        node_id: 'NODE-003', 
        status: 'offline', 
        battery: 0, 
        location: { lat: 7.8900, lng: 125.0800 },
        last_seen: new Date(Date.now() - 7200000).toISOString(),
        has_distress_signal: false
    },
    { 
        id: 4, 
        node_id: 'NODE-004', 
        status: 'online', 
        battery: 67, 
        location: { lat: 7.9200, lng: 125.1150 },
        last_seen: new Date().toISOString(),
        has_distress_signal: false
    },
    { 
        id: 5, 
        node_id: 'NODE-005', 
        status: 'online', 
        battery: 12, 
        location: { lat: 7.8850, lng: 125.0950 },
        last_seen: new Date().toISOString(),
        has_distress_signal: false
    },
    { 
        id: 6, 
        node_id: 'NODE-006', 
        status: 'online', 
        battery: 94, 
        location: { lat: 7.9100, lng: 125.1200 },
        last_seen: new Date().toISOString(),
        has_distress_signal: false
    },
    { 
        id: 7, 
        node_id: 'NODE-007', 
        status: 'offline', 
        battery: 45, 
        location: { lat: 7.8950, lng: 125.0850 },
        last_seen: new Date(Date.now() - 3600000).toISOString(),
        has_distress_signal: false
    }
];

export default function Nodes() {
    const [nodes] = useState(sampleNodes);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredNodes = nodes.filter(node => 
        node.node_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        node.status.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Calculate statistics
    const stats = {
        total: nodes.length,
        online: nodes.filter(n => n.status === 'online').length,
        emergency: nodes.filter(n => n.status === 'emergency' || n.has_distress_signal).length,
        offline: nodes.filter(n => n.status === 'offline').length,
        lowBattery: nodes.filter(n => n.battery < 20).length
    };

    return (
        <Box>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    Mesh Network Nodes
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        placeholder="Search nodes..."
                        size="small"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ width: 300 }}
                    />
                    <Tooltip title="Refresh">
                        <IconButton>
                            <RefreshIcon />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#1976d2', color: 'white' }}>
                        <Typography variant="h5">{stats.total}</Typography>
                        <Typography variant="caption">Total Nodes</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#2ecc71', color: 'white' }}>
                        <Typography variant="h5">{stats.online}</Typography>
                        <Typography variant="caption">Online</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#e74c3c', color: 'white' }}>
                        <Typography variant="h5">{stats.emergency}</Typography>
                        <Typography variant="caption">Emergency</Typography>
                    </Paper>
                </Grid>
                <Grid item xs={6} sm={3}>
                    <Paper sx={{ p: 2, textAlign: 'center', bgcolor: '#f39c12', color: 'white' }}>
                        <Typography variant="h5">{stats.lowBattery}</Typography>
                        <Typography variant="caption">Low Battery</Typography>
                    </Paper>
                </Grid>
            </Grid>

            {/* Node Table - USING YOUR COMPONENT */}
            <Card>
                <CardContent>
                    <NodeTable 
                        nodes={filteredNodes}
                        showEmergencyStatus={true}
                        onNodeClick={(node) => {
                            if (node.has_distress_signal) {
                                alert(`🚨 EMERGENCY at ${node.node_id}!`);
                            } else {
                                alert(`Node ${node.node_id} clicked`);
                            }
                        }}
                    />

                    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                            Showing {filteredNodes.length} of {nodes.length} nodes
                        </Typography>
                        <Chip 
                            icon={<InfoIcon />}
                            label="Sample Data Only" 
                            variant="outlined"
                            color="warning"
                            size="small"
                        />
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}