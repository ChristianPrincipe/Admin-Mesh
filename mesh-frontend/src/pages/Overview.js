import React from 'react';
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Paper,
    Button,
    Alert,
    Box,
    Avatar
} from "@mui/material";
import {
    Emergency as EmergencyIcon,
    Assignment as AssignmentIcon,
    Wifi as WifiIcon,
    Info as InfoIcon
} from "@mui/icons-material";
import NodeMap from "../components/NodeMap";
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
    // Calculate stats
    const stats = {
        activeEmergencies: sampleNodes.filter(n => n.status === 'emergency' || n.has_distress_signal).length,
        totalNodes: sampleNodes.length,
        onlineNodes: sampleNodes.filter(n => n.status === 'online').length,
        lowBattery: sampleNodes.filter(n => n.battery < 20).length,
        totalUsers: sampleNodes.reduce((acc, n) => acc + (n.users || 0), 0)
    };

    return (
        

        <Box sx={{ maxWidth: '1800px', mx: 'auto', px: 4 }}>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: '2.5rem' }}>
                    Emergency Management
                    </Typography>
                    
                </Box>

            {/* Emergency Alert */}
            {stats.activeEmergencies > 0 && (
                <Alert 
                    severity="error" 
                    icon={<EmergencyIcon sx={{ fontSize: 32 }} />}
                    sx={{ 
                        mb: 4, 
                        py: 2,
                        fontSize: '1.2rem',
                        borderRadius: 3,
                        width: '100%',
                        '& .MuiAlert-icon': {
                            fontSize: '2rem'
                        }
                    }}
                    action={
                        <Button color="inherit" size="large" sx={{ fontSize: '1.1rem', py: 1 }}>
                            View All
                        </Button>
                    }
                >
                    {stats.activeEmergencies} Active Emergency/ies Detected!
                </Alert>
            )}

            {/* Summary Cards */}
            <Grid container spacing={4} sx={{ mb: 5 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ borderRadius: 3, width: '100%' }}>
                        <CardContent sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <Avatar sx={{ bgcolor: '#e74c3c', width: 80, height: 80 }}>
                                    <EmergencyIcon sx={{ fontSize: 40 }} />
                                </Avatar>
                                <Box>
                                    <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                                        Emergencies
                                    </Typography>
                                    <Typography variant="h1" sx={{ 
                                        fontWeight: 600, 
                                        fontSize: '4rem',
                                        lineHeight: 1,
                                        color: '#e74c3c'
                                    }}>
                                        {stats.activeEmergencies}
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ borderRadius: 3, width: '100%' }}>
                        <CardContent sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <Avatar sx={{ bgcolor: '#1976d2', width: 80, height: 80 }}>
                                    <WifiIcon sx={{ fontSize: 40 }} />
                                </Avatar>
                                <Box>
                                    <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                                        Total Nodes
                                    </Typography>
                                    <Typography variant="h1" sx={{ 
                                        fontWeight: 600, 
                                        fontSize: '4rem',
                                        lineHeight: 1,
                                        color: '#1976d2'
                                    }}>
                                        {stats.totalNodes}
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ borderRadius: 3, width: '100%' }}>
                        <CardContent sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <Avatar sx={{ bgcolor: '#2ecc71', width: 80, height: 80 }}>
                                    <WifiIcon sx={{ fontSize: 40 }} />
                                </Avatar>
                                <Box>
                                    <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                                        Online
                                    </Typography>
                                    <Typography variant="h1" sx={{ 
                                        fontWeight: 600, 
                                        fontSize: '4rem',
                                        lineHeight: 1,
                                        color: '#2ecc71'
                                    }}>
                                        {stats.onlineNodes}
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ borderRadius: 3, width: '100%' }}>
                        <CardContent sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <Avatar sx={{ bgcolor: '#f39c12', width: 80, height: 80 }}>
                                    <WifiIcon sx={{ fontSize: 40 }} />
                                </Avatar>
                                <Box>
                                    <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                                        Low Battery
                                    </Typography>
                                    <Typography variant="h1" sx={{ 
                                        fontWeight: 600, 
                                        fontSize: '4rem',
                                        lineHeight: 1,
                                        color: '#f39c12'
                                    }}>
                                        {stats.lowBattery}
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Quick Actions */}
            <Paper sx={{ 
                p: 4, 
                mb: 4, 
                bgcolor: '#f8f9fa',
                borderRadius: 3,
                width: '100%'
            }}>
                <Typography variant="h4" sx={{ fontWeight: 600, fontSize: '2rem', mb: 3 }}>
                    Quick Actions
                </Typography>
                <Grid container spacing={3}>
                    <Grid item xs={12} sm={4}>
                        <Button 
                            fullWidth 
                            variant="contained" 
                            color="error"
                            startIcon={<EmergencyIcon sx={{ fontSize: 28 }} />}
                            sx={{ 
                                py: 2.5,
                                fontSize: '1.2rem',
                                borderRadius: 2,
                            }}
                        >
                            View Emergencies
                        </Button>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Button 
                            fullWidth 
                            variant="contained" 
                            color="warning"
                            startIcon={<AssignmentIcon sx={{ fontSize: 28 }} />}
                            sx={{ 
                                py: 2.5,
                                fontSize: '1.2rem',
                                borderRadius: 2,
                            }}
                        >
                            Assign Rescuer
                        </Button>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <Button 
                            fullWidth 
                            variant="outlined"
                            startIcon={<WifiIcon sx={{ fontSize: 28 }} />}
                            sx={{ 
                                py: 2.5,
                                fontSize: '1.2rem',
                                borderRadius: 2,
                            }}
                        >
                            Network Status
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

            {/* Node Map */}
            <Card sx={{ 
                mb: 4, 
                borderRadius: 3,
                width: '100%'
            }}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, fontSize: '2rem', mb: 2 }}>
                        Mesh Network Coverage Map
                    </Typography>
                    <Typography variant="h6" color="text.secondary" paragraph sx={{ fontSize: '1.2rem', mb: 3 }}>
                        Real-time node locations (Sample Data)
                    </Typography>
                    <Box sx={{ 
                        height: 500, 
                        bgcolor: '#f5f5f5', 
                        borderRadius: 2,
                        overflow: 'hidden'
                    }}>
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

            {/* Recent Messages */}
            <Card sx={{ 
                borderRadius: 3,
                width: '100%',
                mb: 4
            }}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, fontSize: '2rem', mb: 3 }}>
                        Recent Messages
                    </Typography>
                    <Messages limit={5} showOnlyDistress={false} />
                </CardContent>
            </Card>

            {/* Sample Data Notice */}
            <Paper sx={{ 
                p: 3, 
                bgcolor: '#fff3e0',
                borderRadius: 3,
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1
            }}>
                <InfoIcon sx={{ fontSize: 24, color: 'warning.main' }} />
                <Typography variant="h6" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
                    Using sample data for prototype demonstration
                </Typography>
            </Paper>
        </Box>
    );
}