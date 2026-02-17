import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    AppBar,
    Toolbar,
    Typography,
    Container,
    Box,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    ListItemIcon,
    IconButton,
    Chip,
    Button,
    useTheme,
    useMediaQuery,
    Avatar,
    Divider,
    Badge,
} from "@mui/material";
import {
    Menu as MenuIcon,
    ChevronLeft as ChevronLeftIcon,
    Logout as LogoutIcon,
    Dashboard as DashboardIcon,
    Settings as SettingsIcon,
    Security as SecurityIcon,
    SignalCellularAlt as NodeIcon,
    Message as MessageIcon,
    Person as PersonIcon,
    Assignment as AssignmentIcon,
    Emergency as EmergencyIcon,
} from "@mui/icons-material";

// IMPORT ALL YOUR PAGE COMPONENTS
import Overview from './Overview';
import Emergencies from './Emergencies';
import Nodes from './Nodes';
import Messages from './Messages';
import Rescuers from './Rescuers';
import Assignments from './Assignments';
import Settings from './Settings';
import Security from './Security';

const DRAWER_WIDTH = 280;

const MENU_ITEMS = [
    { key: "overview", label: "Dashboard", icon: <DashboardIcon /> },
    { key: "emergencies", label: "Emergencies", icon: <EmergencyIcon /> },
    { key: "nodes", label: "Mesh Nodes", icon: <NodeIcon /> },
    { key: "messages", label: "Messages", icon: <MessageIcon /> },
    { key: "rescuers", label: "Rescuers", icon: <PersonIcon /> },
    { key: "assignments", label: "Assignments", icon: <AssignmentIcon /> },
    { key: "settings", label: "Settings", icon: <SettingsIcon /> },
    { key: "security", label: "Security", icon: <SecurityIcon /> },
];

export default function Dashboard() {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    
    // Get current path for active menu
    const [activeMenu, setActiveMenu] = useState(() => {
        const path = location.pathname.split('/').pop();
        return path || 'overview';
    });
    
    const [drawerOpen, setDrawerOpen] = useState(!isMobile);

    // Update active menu when URL changes
    React.useEffect(() => {
        const path = location.pathname.split('/').pop() || 'overview';
        setActiveMenu(path);
    }, [location]);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const handleMenuClick = (menuKey) => {
        setActiveMenu(menuKey);
        if (menuKey === 'overview') {
            navigate('/dashboard');
        } else {
            navigate(`/dashboard/${menuKey}`);
        }
        if (isMobile) setDrawerOpen(false);
    };

    // RENDER THE CORRECT COMPONENT BASED ON ACTIVE MENU
    const renderContent = () => {
        switch(activeMenu) {
            case 'overview':
                return <Overview />;
            case 'emergencies':
                return <Emergencies />;
            case 'nodes':
                return <Nodes />;
            case 'messages':
                return <Messages />;
            case 'rescuers':
                return <Rescuers />;
            case 'assignments':
                return <Assignments />;
            case 'settings':
                return <Settings />;
            case 'security':
                return <Security />;
            default:
                return <Overview />;
        }
    };

    return (
        <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f8fafc" }}>
            {/* App Bar */}
            <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1, bgcolor: "#e74c3c" }}>
                <Toolbar>
                    <IconButton color="inherit" onClick={() => setDrawerOpen(!drawerOpen)} sx={{ mr: 2 }}>
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 700, flexGrow: 1 }}>
                        ResQMesh - CDRRMO Command Center
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Chip
                            label={user?.name || 'Admin'}
                            avatar={<Avatar>{user?.name?.charAt(0) || 'A'}</Avatar>}
                        />
                        <Button color="inherit" onClick={handleLogout} startIcon={<LogoutIcon />}>
                            Logout
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Drawer */}
            <Drawer
                variant={isMobile ? "temporary" : "persistent"}
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                sx={{
                    "& .MuiDrawer-paper": {
                        width: DRAWER_WIDTH,
                        bgcolor: "#1e293b",
                        color: "#fff",
                        mt: 8
                    },
                }}
            >
                <Box sx={{ overflow: "auto", mt: 2 }}>
                    <List>
                        {MENU_ITEMS.map((item) => (
                            <ListItemButton
                                key={item.key}
                                selected={activeMenu === item.key}
                                onClick={() => handleMenuClick(item.key)}
                                sx={{
                                    py: 1.5,
                                    px: 3,
                                    color: activeMenu === item.key ? '#fff' : '#94a3b8',
                                    bgcolor: activeMenu === item.key ? '#e74c3c' : 'transparent',
                                    '&:hover': {
                                        bgcolor: activeMenu === item.key ? '#c0392b' : '#334155',
                                    },
                                }}
                            >
                                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.label} />
                            </ListItemButton>
                        ))}
                    </List>
                </Box>
            </Drawer>

            {/* Main Content - THIS IS WHERE THE PAGES APPEAR */}
            <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
                <Container maxWidth="xl">
                    {renderContent()}
                </Container>
            </Box>
        </Box>
    );
}