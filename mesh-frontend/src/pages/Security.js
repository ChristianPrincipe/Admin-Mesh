import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Alert,
  Grid,
  Card,
  CardContent,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
} from '@mui/material';
import {
  Person as PersonIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  AdminPanelSettings as AdminIcon,
  VpnKey as KeyIcon,
  History as HistoryIcon,
  Info as InfoIcon,
  Security as SecurityIcon,
} from '@mui/icons-material';

export default function Security() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'admin', lastLogin: '2024-02-14 10:30' },
    { id: 2, name: 'John Doe', email: 'john@example.com', role: 'operator', lastLogin: '2024-02-14 09:15' },
    { id: 3, name: 'Jane Smith', email: 'jane@example.com', role: 'viewer', lastLogin: '2024-02-13 16:45' },
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [auditLogs] = useState([
    { id: 1, user: 'Admin User', action: 'Login', timestamp: '2024-02-14 10:30', ip: '192.168.1.100' },
    { id: 2, user: 'John Doe', action: 'Updated node NODE-001', timestamp: '2024-02-14 09:20', ip: '192.168.1.101' },
    { id: 3, user: 'Jane Smith', action: 'Viewed map', timestamp: '2024-02-13 16:50', ip: '192.168.1.102' },
  ]);

  const handleAddUser = () => {
    setSelectedUser(null);
    setOpenDialog(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setOpenDialog(true);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  const getRoleColor = (role) => {
    switch(role) {
      case 'admin': return 'error';
      case 'operator': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ maxWidth: '1800px', mx: 'auto', px: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: '2.5rem' }}>
          Security & Access Control
        </Typography>
        <Chip 
          label={`${users.filter(u => u.role === 'admin').length} Admins`}
          color="error"
          sx={{ fontSize: '1.1rem', py: 2, px: 2 }}
        />
      </Box>

      {/* Security Alert Banner */}
      <Alert 
        severity="info"
        icon={<SecurityIcon sx={{ fontSize: 32 }} />}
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
            View Logs
          </Button>
        }
      >
        Two-factor authentication is recommended for all administrator accounts
      </Alert>

      {/* Stats Cards */}
      <Grid container spacing={4} sx={{ mb: 5 }}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, width: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar sx={{ bgcolor: '#1976d2', width: 80, height: 80 }}>
                  <PersonIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Total Users
                  </Typography>
                  <Typography variant="h1" sx={{ 
                    fontWeight: 600, 
                    fontSize: '4rem',
                    lineHeight: 1,
                    color: '#1976d2'
                  }}>
                    {users.length}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, width: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar sx={{ bgcolor: '#2ecc71', width: 80, height: 80 }}>
                  <AdminIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Administrators
                  </Typography>
                  <Typography variant="h1" sx={{ 
                    fontWeight: 600, 
                    fontSize: '4rem',
                    lineHeight: 1,
                    color: '#2ecc71'
                  }}>
                    {users.filter(u => u.role === 'admin').length}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 3, width: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar sx={{ bgcolor: '#f39c12', width: 80, height: 80 }}>
                  <KeyIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Uptime
                  </Typography>
                  <Typography variant="h1" sx={{ 
                    fontWeight: 600, 
                    fontSize: '4rem',
                    lineHeight: 1,
                    color: '#f39c12'
                  }}>
                    99.9%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content Grid - with proper spacing between columns */}
      <Grid container spacing={6} sx={{ mb: 4 }}>
        {/* User Management - Left side */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4, borderRadius: 3, width: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, fontSize: '2rem' }}>User Management</Typography>
              <Button 
                variant="contained" 
                startIcon={<AddIcon sx={{ fontSize: 24 }} />} 
                onClick={handleAddUser}
                sx={{ py: 1.5, px: 3, fontSize: '1rem', borderRadius: 2 }}
              >
                Add User
              </Button>
            </Box>

            <List>
              {users.map((user) => (
                <React.Fragment key={user.id}>
                  <ListItem
                    secondaryAction={
                      <Stack direction="row" spacing={1}>
                        <IconButton 
                          onClick={() => handleEditUser(user)} 
                          size="small"
                          sx={{ 
                            width: 36, 
                            height: 36,
                            '&:hover': { bgcolor: 'primary.light', color: 'white' }
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton 
                          onClick={() => handleDeleteUser(user.id)} 
                          size="small"
                          sx={{ 
                            width: 36, 
                            height: 36,
                            '&:hover': { bgcolor: 'error.light', color: 'white' }
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    }
                    sx={{ py: 2 }}
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ 
                        bgcolor: `${getRoleColor(user.role)}.light`,
                        width: 48,
                        height: 48,
                      }}>
                        <PersonIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.5 }}>
                          <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 600 }}>
                            {user.name}
                          </Typography>
                          <Chip 
                            label={user.role} 
                            size="small" 
                            color={getRoleColor(user.role)} 
                            sx={{ fontSize: '0.8rem' }}
                          />
                        </Box>
                      }
                      secondary={
                        <>
                          <Typography variant="body2" color="text.primary" sx={{ fontSize: '0.95rem' }}>
                            {user.email}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                            Last login: {user.lastLogin}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                  <Divider variant="inset" component="li" sx={{ ml: 8 }} />
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Recent Activity - Right side with left margin for spacing */}
        <Grid item xs={12} md={6}>
          <Box sx={{ pl: { md: 5 } }}>
            <Paper sx={{ p: 4, borderRadius: 3, width: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar sx={{ bgcolor: '#9b59b6', width: 48, height: 48 }}>
                  <HistoryIcon sx={{ fontSize: 24 }} />
                </Avatar>
                <Typography variant="h4" sx={{ fontWeight: 600, fontSize: '2rem' }}>Recent Activity</Typography>
              </Box>

              <List>
                {auditLogs.map((log) => (
                  <React.Fragment key={log.id}>
                    <ListItem sx={{ py: 2 }}>
                      <ListItemText
                        primary={
                          <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 600, mb: 0.5 }}>
                            {log.action}
                          </Typography>
                        }
                        secondary={
                          <>
                            <Typography variant="body2" color="text.primary" sx={{ fontSize: '0.95rem' }}>
                              {log.user} — {log.timestamp}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                              IP: {log.ip}
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                    <Divider component="li" />
                  </React.Fragment>
                ))}
              </List>
            </Paper>
          </Box>
        </Grid>

        {/* Security Settings - Full width at bottom */}
        <Grid item xs={12}>
          <Paper sx={{ p: 4, borderRadius: 3, width: '100%', mt: 2 }}>
            <Typography variant="h4" sx={{ fontWeight: 600, fontSize: '2rem', mb: 3 }}>Security Settings</Typography>
            
            <Alert 
              severity="info" 
              icon={<InfoIcon sx={{ fontSize: 24 }} />}
              sx={{ 
                mb: 4, 
                py: 2,
                fontSize: '1rem',
                borderRadius: 2,
              }}
            >
              Two-factor authentication is recommended for all administrator accounts.
            </Alert>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Session Timeout (minutes)"
                  type="number"
                  defaultValue={30}
                  InputProps={{ 
                    inputProps: { min: 5, max: 120 },
                    sx: { py: 1.5, fontSize: '1rem' }
                  }}
                  InputLabelProps={{
                    sx: { fontSize: '1rem' }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Max Login Attempts"
                  type="number"
                  defaultValue={5}
                  InputProps={{ 
                    inputProps: { min: 3, max: 10 },
                    sx: { py: 1.5, fontSize: '1rem' }
                  }}
                  InputLabelProps={{
                    sx: { fontSize: '1rem' }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <Button 
                  variant="contained" 
                  sx={{ 
                    mt: 2,
                    py: 1.5,
                    px: 4,
                    fontSize: '1rem',
                    borderRadius: 2
                  }}
                >
                  Update Security Settings
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Add/Edit User Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: '1.5rem', py: 3 }}>
          {selectedUser ? 'Edit User' : 'Add New User'}
        </DialogTitle>
        <DialogContent dividers sx={{ p: 3 }}>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              autoFocus
              label="Full Name"
              fullWidth
              defaultValue={selectedUser?.name || ''}
              InputProps={{
                sx: { py: 1.5, fontSize: '1rem' }
              }}
              InputLabelProps={{
                sx: { fontSize: '1rem' }
              }}
            />
            <TextField
              label="Email Address"
              type="email"
              fullWidth
              defaultValue={selectedUser?.email || ''}
              InputProps={{
                sx: { py: 1.5, fontSize: '1rem' }
              }}
              InputLabelProps={{
                sx: { fontSize: '1rem' }
              }}
            />
            {!selectedUser && (
              <TextField 
                label="Password" 
                type="password" 
                fullWidth 
                InputProps={{
                  sx: { py: 1.5, fontSize: '1rem' }
                }}
                InputLabelProps={{
                  sx: { fontSize: '1rem' }
                }}
              />
            )}
            <FormControl fullWidth>
              <InputLabel sx={{ fontSize: '1rem' }}>Role</InputLabel>
              <Select
                value={selectedUser?.role || 'viewer'}
                label="Role"
                sx={{ fontSize: '1rem' }}
              >
                <MenuItem value="admin" sx={{ fontSize: '1rem', py: 1.5 }}>Administrator</MenuItem>
                <MenuItem value="operator" sx={{ fontSize: '1rem', py: 1.5 }}>Operator</MenuItem>
                <MenuItem value="viewer" sx={{ fontSize: '1rem', py: 1.5 }}>Viewer</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button onClick={() => setOpenDialog(false)} size="large">Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)} size="large">
            {selectedUser ? 'Save Changes' : 'Add User'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}