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
  Security as SecurityIcon,
  Person as PersonIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  AdminPanelSettings as AdminIcon,
  VpnKey as KeyIcon,
  History as HistoryIcon,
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

  // Function to get chip color based on role
  const getRoleColor = (role) => {
    switch(role) {
      case 'admin': return 'error';
      case 'operator': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Security & Access Control
      </Typography>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  <PersonIcon />
                </Avatar>
                <Box>
                  <Typography variant="h4">{users.length}</Typography>
                  <Typography color="text.secondary">Total Users</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'success.main' }}>
                  <AdminIcon />
                </Avatar>
                <Box>
                  <Typography variant="h4">
                    {users.filter(u => u.role === 'admin').length}
                  </Typography>
                  <Typography color="text.secondary">Administrators</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ bgcolor: 'warning.main' }}>
                  <KeyIcon />
                </Avatar>
                <Box>
                  <Typography variant="h4">99.9%</Typography>
                  <Typography color="text.secondary">Uptime</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* User Management */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">User Management</Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddUser}
                size="small"
              >
                Add User
              </Button>
            </Box>

            <List>
              {users.map((user) => (
                <React.Fragment key={user.id}>
                  <ListItem
                    alignItems="flex-start"
                    secondaryAction={
                      <Stack direction="row" spacing={1} sx={{ ml: 2 }}>
                        <IconButton 
                          edge="end" 
                          onClick={() => handleEditUser(user)}
                          size="small"
                          sx={{ 
                            bgcolor: 'action.hover',
                            '&:hover': { bgcolor: 'primary.light', color: 'white' }
                          }}
                        >
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton 
                          edge="end" 
                          onClick={() => handleDeleteUser(user.id)}
                          size="small"
                          sx={{ 
                            bgcolor: 'action.hover',
                            '&:hover': { bgcolor: 'error.light', color: 'white' }
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    }
                    sx={{ pr: 12 }} // Add right padding for actions
                  >
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: `${getRoleColor(user.role)}.light` }}>
                        <PersonIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                            {user.name}
                          </Typography>
                          <Chip
                            label={user.role}
                            size="small"
                            color={getRoleColor(user.role)}
                            sx={{ 
                              textTransform: 'capitalize',
                              fontWeight: 500,
                            }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box component="span" sx={{ display: 'block', mt: 0.5 }}>
                          <Typography component="span" variant="body2" color="text.primary">
                            {user.email}
                          </Typography>
                          <br />
                          <Typography component="span" variant="caption" color="text.secondary">
                            Last login: {user.lastLogin}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                  <Divider variant="inset" component="li" />
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Audit Logs */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <HistoryIcon />
              <Typography variant="h6">Recent Activity</Typography>
            </Box>

            <List>
              {auditLogs.map((log) => (
                <React.Fragment key={log.id}>
                  <ListItem alignItems="flex-start">
                    <ListItemText
                      primary={
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {log.action}
                        </Typography>
                      }
                      secondary={
                        <>
                          <Typography component="span" variant="body2" color="text.primary">
                            {log.user}
                          </Typography>
                          {` — ${log.timestamp}`}
                          <br />
                          <Typography component="span" variant="caption" color="text.secondary">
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
        </Grid>

        {/* Security Settings */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Security Settings
            </Typography>
            
            <Alert severity="info" sx={{ mb: 2 }}>
              Two-factor authentication is recommended for all administrator accounts.
            </Alert>

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Session Timeout (minutes)"
                  type="number"
                  defaultValue={30}
                  InputProps={{ inputProps: { min: 5, max: 120 } }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Max Login Attempts"
                  type="number"
                  defaultValue={5}
                  InputProps={{ inputProps: { min: 3, max: 10 } }}
                />
              </Grid>
              <Grid item xs={12}>
                <Button variant="contained" sx={{ mt: 2 }}>
                  Update Security Settings
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Add/Edit User Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedUser ? 'Edit User' : 'Add New User'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              autoFocus
              label="Full Name"
              type="text"
              fullWidth
              defaultValue={selectedUser?.name || ''}
            />
            <TextField
              label="Email Address"
              type="email"
              fullWidth
              defaultValue={selectedUser?.email || ''}
            />
            {!selectedUser && (
              <TextField
                label="Password"
                type="password"
                fullWidth
              />
            )}
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <Select
                value={selectedUser?.role || 'viewer'}
                label="Role"
                onChange={() => {}}
              >
                <MenuItem value="admin">Administrator</MenuItem>
                <MenuItem value="operator">Operator</MenuItem>
                <MenuItem value="viewer">Viewer</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            {selectedUser ? 'Save Changes' : 'Add User'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}