import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    Container,
    Paper,
    TextField,
    Button,
    Typography,
    Box,
    Alert,
    Avatar,
    Chip
} from '@mui/material';
import {
    Security as SecurityIcon,
    Emergency as EmergencyIcon,
    VpnKey as KeyIcon,
    Info as InfoIcon
} from '@mui/icons-material';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        const result = await login(email, password);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error);
        }
    };

    return (
        <Box sx={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center',
            bgcolor: '#f5f5f5',
            py: 4
        }}>
            <Container maxWidth="sm">
                <Paper 
                    elevation={6}
                    sx={{ 
                        p: 5, 
                        borderRadius: 4,
                        width: '100%',
                        bgcolor: '#ffffff',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                    }}
                >
                    {/* Logo/Header Section */}
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}>
                            <Avatar sx={{ bgcolor: '#e74c3c', width: 70, height: 70 }}>
                                <EmergencyIcon sx={{ fontSize: 36 }} />
                            </Avatar>
                            <Avatar sx={{ bgcolor: '#1976d2', width: 70, height: 70 }}>
                                <SecurityIcon sx={{ fontSize: 36 }} />
                            </Avatar>
                        </Box>
                        <Typography variant="h3" sx={{ fontWeight: 'bold', fontSize: '2.8rem', mb: 1, color: '#2c3e50' }}>
                            ResQMesh
                        </Typography>
                        <Chip 
                            label="CDRRMO Command Center"
                            sx={{ 
                                fontSize: '1.1rem', 
                                py: 2.5, 
                                px: 3,
                                bgcolor: '#1976d2',
                                color: 'white',
                                fontWeight: 500,
                                borderRadius: 2
                            }}
                        />
                    </Box>

                    {/* Alert Banner */}
                    {error && (
                        <Alert 
                            severity="error" 
                            icon={<InfoIcon sx={{ fontSize: 24 }} />}
                            sx={{ 
                                mb: 3, 
                                py: 1.5,
                                fontSize: '1rem',
                                borderRadius: 2,
                                width: '100%',
                                bgcolor: '#ffebee',
                                color: '#c62828',
                                border: '1px solid #ffcdd2',
                                '& .MuiAlert-icon': {
                                    color: '#c62828'
                                }
                            }}
                        >
                            {error}
                        </Alert>
                    )}

                    {/* Login Form */}
                    <Box component="form" onSubmit={handleSubmit}>
                        <Typography variant="h5" sx={{ fontWeight: 600, fontSize: '1.6rem', mb: 3, color: '#2c3e50' }}>
                            Sign In
                        </Typography>
                        
                        <TextField
                            fullWidth
                            label="Email Address"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            margin="normal"
                            required
                            InputProps={{
                                sx: { py: 1.5, fontSize: '1.1rem' }
                            }}
                            InputLabelProps={{
                                sx: { fontSize: '1.1rem' }
                            }}
                            sx={{ mb: 2 }}
                        />
                        
                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            margin="normal"
                            required
                            InputProps={{
                                sx: { py: 1.5, fontSize: '1.1rem' }
                            }}
                            InputLabelProps={{
                                sx: { fontSize: '1.1rem' }
                            }}
                            sx={{ mb: 3 }}
                        />
                        
                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            size="large"
                            sx={{ 
                                py: 2,
                                fontSize: '1.2rem',
                                borderRadius: 2,
                                mb: 3,
                                bgcolor: '#e74c3c',
                                '&:hover': {
                                    bgcolor: '#c0392b'
                                }
                            }}
                        >
                            Login to Dashboard
                        </Button>

                        {/* Demo Credentials */}
                        <Paper 
                            variant="outlined" 
                            sx={{ 
                                p: 2.5, 
                                mt: 2,
                                bgcolor: '#f8f9fa',
                                borderRadius: 2,
                                borderColor: '#e0e0e0'
                            }}
                        >
                            <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 1.5, fontSize: '0.95rem' }}>
                                Demo Credentials
                            </Typography>
                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                                <Chip 
                                    icon={<InfoIcon sx={{ fontSize: 16, color: '#1976d2' }} />}
                                    label="admin@cdrrmo.gov"
                                    variant="outlined"
                                    sx={{ 
                                        fontSize: '0.9rem',
                                        py: 1.5,
                                        borderColor: '#1976d2',
                                        color: '#1976d2',
                                        '& .MuiChip-icon': {
                                            color: '#1976d2'
                                        }
                                    }}
                                />
                                <Chip 
                                    icon={<KeyIcon sx={{ fontSize: 16, color: '#e74c3c' }} />}
                                    label="admin123"
                                    variant="outlined"
                                    sx={{ 
                                        fontSize: '0.9rem',
                                        py: 1.5,
                                        borderColor: '#e74c3c',
                                        color: '#e74c3c',
                                        '& .MuiChip-icon': {
                                            color: '#e74c3c'
                                        }
                                    }}
                                />
                            </Box>
                        </Paper>
                    </Box>

                    {/* Footer */}
                    <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4, fontSize: '0.9rem' }}>
                        © 2024 ResQMesh - Emergency Response System
                    </Typography>
                </Paper>
            </Container>
        </Box>
    );
}