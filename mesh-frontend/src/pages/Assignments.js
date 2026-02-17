import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Add if using navigation
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Assignment as AssignmentIcon,
  Person as PersonIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CompletedIcon,
  Warning as WarningIcon,
  Emergency as EmergencyIcon,
} from '@mui/icons-material';

export default function Assignments({ nodes = [] }) {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with actual API calls
    setTimeout(() => {
      setAssignments([
        {
          id: 1,
          emergencyId: 'EMG-001',
          type: 'Medical',
          status: 'in-progress',
          rescuer: 'John Smith',
          rescuerTeam: 'Search & Rescue',
          location: 'Brgy. Poblacion, Valencia City',
          assignedAt: new Date(Date.now() - 3600000).toISOString(),
          eta: '10 minutes',
          lastUpdate: new Date().toISOString(),
        },
        {
          id: 2,
          emergencyId: 'EMG-002',
          type: 'Fire',
          status: 'assigned',
          rescuer: 'James Wilson',
          rescuerTeam: 'Fire',
          location: 'Brgy. Lourdes, Valencia City',
          assignedAt: new Date(Date.now() - 7200000).toISOString(),
          eta: '15 minutes',
          lastUpdate: new Date(Date.now() - 1800000).toISOString(),
        },
        {
          id: 3,
          emergencyId: 'EMG-003',
          type: 'Rescue',
          status: 'completed',
          rescuer: 'Maria Garcia',
          rescuerTeam: 'Medical',
          location: 'Brgy. San Jose, Valencia City',
          assignedAt: new Date(Date.now() - 86400000).toISOString(),
          completedAt: new Date(Date.now() - 43200000).toISOString(),
          eta: '20 minutes',
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'assigned': return 'warning';
      case 'in-progress': return 'info';
      case 'completed': return 'success';
      default: return 'default';
    }
  };

  const activeAssignments = assignments.filter(a => a.status !== 'completed').length;

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Case Assignments
      </Typography>

      {activeAssignments > 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>
          {activeAssignments} active assignment(s) in progress
        </Alert>
      )}

      {loading && <LinearProgress sx={{ mb: 2 }} />}

      <Grid container spacing={3}>
        {assignments.map((assignment) => (
          <Grid item xs={12} key={assignment.id}>
            <Card sx={{ 
              borderLeft: '6px solid',
              borderLeftColor: assignment.status === 'completed' ? '#2ecc71' :
                             assignment.status === 'in-progress' ? '#3498db' : '#f39c12'
            }}>
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={8}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Avatar sx={{ bgcolor: assignment.status === 'completed' ? 'success.light' : 'warning.light' }}>
                        <AssignmentIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="h6">
                          {assignment.type} Emergency - {assignment.emergencyId}
                        </Typography>
                        <Chip
                          label={assignment.status}
                          size="small"
                          color={getStatusColor(assignment.status)}
                          sx={{ mt: 0.5 }}
                        />
                      </Box>
                    </Box>

                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <PersonIcon fontSize="small" color="action" />
                          <Typography variant="body2">
                            {assignment.rescuer} - {assignment.rescuerTeam}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationIcon fontSize="small" color="action" />
                          <Typography variant="body2">{assignment.location}</Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <ScheduleIcon fontSize="small" color="action" />
                          <Typography variant="body2">
                            Assigned: {new Date(assignment.assignedAt).toLocaleString()}
                          </Typography>
                        </Box>
                      </Grid>
                      {assignment.eta && (
                        <Grid item xs={12} sm={6}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <ScheduleIcon fontSize="small" color="action" />
                            <Typography variant="body2">
                              ETA: {assignment.eta}
                            </Typography>
                          </Box>
                        </Grid>
                      )}
                      {assignment.completedAt && (
                        <Grid item xs={12}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CompletedIcon fontSize="small" color="success" />
                            <Typography variant="body2">
                              Completed: {new Date(assignment.completedAt).toLocaleString()}
                            </Typography>
                          </Box>
                        </Grid>
                      )}
                    </Grid>
                  </Grid>

                  <Grid item xs={12} md={4} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    {assignment.status === 'assigned' && (
                      <Button
                        variant="contained"
                        color="primary"
                        startIcon={<LocationIcon />}
                        sx={{ mr: 1 }}
                      >
                        Track Rescuer
                      </Button>
                    )}
                    {assignment.status === 'in-progress' && (
                      <Button
                        variant="contained"
                        color="success"
                        startIcon={<CompletedIcon />}
                      >
                        Mark Complete
                      </Button>
                    )}
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}