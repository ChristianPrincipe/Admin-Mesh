import React, { useState } from 'react';
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Paper,
    Button,
    Alert,
    Box,
    Chip,
    Avatar,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Divider
} from "@mui/material";
import {
    Emergency as EmergencyIcon,
    Assignment as AssignmentIcon,
    Wifi as WifiIcon,
    Battery20 as BatteryLowIcon,
    BatteryFull as BatteryFullIcon,
    Message as MessageIcon,
    Warning as WarningIcon,
    LocationOn as LocationIcon,
    People as PeopleIcon
} from "@mui/icons-material";
import NodeMap from "../components/NodeMap"; // IMPORT YOUR NODE MAP
import Messages from './Messages';

// Sample nodes data for the map
const sampleNodes = [
    { 
        id: 1, 
        node_id: 'NODE-001', 
        status: 'online', 
        battery: 85, 
        location: { lat: 7.9047, lng: 125.0989 },
        last_seen: new Date().toISOString(),
        users: 3
    },
    { 
        id: 2, 
        node_id: 'NODE-002', 
        status: 'emergency', 
        battery: 23, 
        location: { lat: 7.9156, lng: 125.1050 },
        last_seen: new Date().toISOString(),
        has_distress_signal: true,
        users: 1
    },
    { 
        id: 3, 
        node_id: 'NODE-003', 
        status: 'offline', 
        battery: 0, 
        location: { lat: 7.8900, lng: 125.0800 },
        last_seen: new Date(Date.now() - 7200000).toISOString(),
        users: 0
    },
    { 
        id: 4, 
        node_id: 'NODE-004', 
        status: 'online', 
        battery: 67, 
        location: { lat: 7.9200, lng: 125.1150 },
        last_seen: new Date().toISOString(),
        users: 5
    },
    { 
        id: 5, 
        node_id: 'NODE-005', 
        status: 'online', 
        battery: 12, 
        location: { lat: 7.8850, lng: 125.0950 },
        last_seen: new Date().toISOString(),
        users: 2
    },
];

export default function Overview() {
    const [offlineMode] = useState(false);
    
    // Calculate stats
    const stats = {
        activeEmergencies: sampleNodes.filter(n => n.status === 'emergency' || n.has_distress_signal).length,
        totalNodes: sampleNodes.length,
        onlineNodes: sampleNodes.filter(n => n.status === 'online').length,
        lowBattery: sampleNodes.filter(n => n.battery < 20).length,
        totalUsers: sampleNodes.reduce((acc, n) => acc + (n.users || 0), 0)
    };

    return (
        <Box>
            {/* Emergency Alert */}
            {stats.activeEmergencies > 0 && (
                <Alert 
                    severity="error" 
                    icon={<EmergencyIcon />}
                    sx={{ mb: 3 }}
                    action={
                        <Button color="inherit" size="small">
                            View All
                        </Button>
                    }
                >
                    {stats.activeEmergencies} Active Emergency/ies Detected!
                </Alert>
            )}

            {/* Summary Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ borderLeft: '4px solid #e74c3c' }}>
                        <CardContent>
                            <Typography color="text.secondary" gutterBottom>Emergencies</Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#e74c3c' }}>
                                {stats.activeEmergencies}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="text.secondary" gutterBottom>Total Nodes</Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                                {stats.totalNodes}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ borderLeft: '4px solid #2ecc71' }}>
                        <CardContent>
                            <Typography color="text.secondary" gutterBottom>Online</Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2ecc71' }}>
                                {stats.onlineNodes}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ borderLeft: '4px solid #f39c12' }}>
                        <CardContent>
                            <Typography color="text.secondary" gutterBottom>Low Battery</Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#f39c12' }}>
                                {stats.lowBattery}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Quick Actions */}
            <Paper sx={{ p: 2, mb: 4, bgcolor: '#f8f9fa' }}>
                <Typography variant="h6" gutterBottom>Quick Actions</Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                        <Button 
                            fullWidth 
                            variant="contained" 
                            color="error"
                            startIcon={<EmergencyIcon />}
                        >
                            View Emergencies
                        </Button>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Button 
                            fullWidth 
                            variant="contained" 
                            color="warning"
                            startIcon={<AssignmentIcon />}
                        >
                            Assign Rescuer
                        </Button>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Button 
                            fullWidth 
                            variant="outlined"
                            startIcon={<WifiIcon />}
                        >
                            Network Status
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

            {/* Node Map - USING YOUR COMPONENT */}
            <Card sx={{ mb: 4 }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Mesh Network Coverage Map
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                        Real-time node locations (Sample Data)
                    </Typography>
                    <Box sx={{ height: 400, bgcolor: '#f5f5f5', borderRadius: 2 }}>
                        <NodeMap 
                            nodes={sampleNodes} 
                            showEmergencies={true}
                            onNodeClick={(node) => {
                                alert(`Node ${node.node_id} clicked!\nStatus: ${node.status}\nBattery: ${node.battery}%`);
                            }}
                        />
                    </Box>
                </CardContent>
            </Card>

            {/* Recent Messages - USING YOUR MESSAGES COMPONENT */}
            <Card>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        Recent Messages
                    </Typography>
                    <Messages limit={5} showOnlyDistress={false} />
                </CardContent>
            </Card>

            {/* Sample Data Notice */}
            <Paper sx={{ p: 2, mt: 3, bgcolor: '#fff3e0' }}>
                <Typography variant="body2" color="text.secondary" align="center">
                    ⓘ Using sample data for prototype demonstration
                </Typography>
            </Paper>
        </Box>
    );
}