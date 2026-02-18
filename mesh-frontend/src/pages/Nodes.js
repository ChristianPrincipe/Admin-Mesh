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
    Alert,
    Avatar,
    Button
} from "@mui/material";
import {
    Search as SearchIcon,
    Refresh as RefreshIcon,
    Info as InfoIcon,
    Router as RouterIcon,
    Battery20 as BatteryLowIcon,
    Warning as WarningIcon,
    CheckCircle as OnlineIcon,
    OfflineBolt as OfflineIcon
} from "@mui/icons-material";
import NodeTable from "../components/NodeTable";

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

    const stats = {
        total: nodes.length,
        online: nodes.filter(n => n.status === 'online').length,
        emergency: nodes.filter(n => n.status === 'emergency' || n.has_distress_signal).length,
        offline: nodes.filter(n => n.status === 'offline').length,
        lowBattery: nodes.filter(n => n.battery < 20).length
    };

    return (
        <Box sx={{ maxWidth: '1800px', mx: 'auto', px: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: '2.5rem' }}>
                    Mesh Network Nodes
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <TextField
                        placeholder="Search nodes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ fontSize: 28 }} />
                                </InputAdornment>
                            ),
                            sx: { py: 1.5, fontSize: '1.2rem' }
                        }}
                        sx={{ width: 350 }}
                    />
                    <Tooltip title="Refresh">
                        <IconButton sx={{ width: 52, height: 52, bgcolor: 'action.hover' }}>
                            <RefreshIcon sx={{ fontSize: 26 }} />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Box>

            {stats.emergency > 0 && (
                <Alert 
                    severity="error"
                    icon={<WarningIcon sx={{ fontSize: 32 }} />}
                    sx={{ mb: 4, py: 2, fontSize: '1.2rem', borderRadius: 3, width: '100%' }}
                    action={
                        <Button color="inherit" size="large" sx={{ fontSize: '1.1rem', py: 1 }}>
                            View All
                        </Button>
                    }
                >
                    {stats.emergency} Node(s) in Emergency Status!
                </Alert>
            )}

            <Grid container spacing={4} sx={{ mb: 5 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ borderRadius: 3, width: '100%' }}>
                        <CardContent sx={{ p: 4 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                <Avatar sx={{ bgcolor: '#1976d2', width: 80, height: 80 }}>
                                    <RouterIcon sx={{ fontSize: 40 }} />
                                </Avatar>
                                <Box>
                                    <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                                        Total Nodes
                                    </Typography>
                                    <Typography variant="h1" sx={{ fontWeight: 600, fontSize: '4rem', lineHeight: 1, color: '#1976d2' }}>
                                        {stats.total}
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
                                    <OnlineIcon sx={{ fontSize: 40 }} />
                                </Avatar>
                                <Box>
                                    <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                                        Online
                                    </Typography>
                                    <Typography variant="h1" sx={{ fontWeight: 600, fontSize: '4rem', lineHeight: 1, color: '#2ecc71' }}>
                                        {stats.online}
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
                                <Avatar sx={{ bgcolor: '#e74c3c', width: 80, height: 80 }}>
                                    <WarningIcon sx={{ fontSize: 40 }} />
                                </Avatar>
                                <Box>
                                    <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                                        Emergency
                                    </Typography>
                                    <Typography variant="h1" sx={{ fontWeight: 600, fontSize: '4rem', lineHeight: 1, color: '#e74c3c' }}>
                                        {stats.emergency}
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
                                    <BatteryLowIcon sx={{ fontSize: 40 }} />
                                </Avatar>
                                <Box>
                                    <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                                        Low Battery
                                    </Typography>
                                    <Typography variant="h1" sx={{ fontWeight: 600, fontSize: '4rem', lineHeight: 1, color: '#f39c12' }}>
                                        {stats.lowBattery}
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Card sx={{ borderRadius: 3, width: '100%', boxShadow: 3, mb: 3 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="h5" sx={{ fontWeight: 600, fontSize: '1.8rem' }}>
                            Node List
                        </Typography>
                        <Chip 
                            icon={<InfoIcon sx={{ fontSize: 20 }} />}
                            label="Live Data" 
                            color="success"
                            sx={{ fontSize: '1rem', py: 1.5 }}
                        />
                    </Box>
                    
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

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
                            Showing {filteredNodes.length} of {nodes.length} nodes
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Chip icon={<OnlineIcon sx={{ fontSize: 16 }} />} label={`${stats.online} Online`} size="small" color="success" variant="outlined" />
                            <Chip icon={<OfflineIcon sx={{ fontSize: 16 }} />} label={`${stats.offline} Offline`} size="small" variant="outlined" />
                        </Box>
                    </Box>
                </CardContent>
            </Card>

            <Paper sx={{ p: 2, bgcolor: '#fff3e0', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                <InfoIcon sx={{ fontSize: 20, color: 'warning.main' }} />
                <Typography variant="body2" color="text.secondary">
                    Using sample data for prototype demonstration
                </Typography>
            </Paper>
        </Box>
    );
}