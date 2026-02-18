import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Avatar,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Assignment as AssignmentIcon,
  Person as PersonIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CompletedIcon,
  Info as InfoIcon,
} from '@mui/icons-material';

export default function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
        {
          id: 4,
          emergencyId: 'EMG-004',
          type: 'Accident',
          status: 'assigned',
          rescuer: 'Robert Chen',
          rescuerTeam: 'Search & Rescue',
          location: 'Brgy. Batangan, Valencia City',
          assignedAt: new Date(Date.now() - 10800000).toISOString(),
          eta: '8 minutes',
          lastUpdate: new Date(Date.now() - 600000).toISOString(),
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

  const getStatusIcon = (status) => {
    switch(status) {
      case 'assigned': return <ScheduleIcon />;
      case 'in-progress': return <LocationIcon />;
      case 'completed': return <CompletedIcon />;
      default: return <AssignmentIcon />;
    }
  };

  const activeAssignments = assignments.filter(a => a.status !== 'completed').length;

  return (
    <Box sx={{ maxWidth: '1800px', mx: 'auto', px: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: '2.5rem' }}>
          Case Assignments
        </Typography>
        <Chip 
          label={`${activeAssignments} Active`}
          color="warning"
          sx={{ fontSize: '1.1rem', py: 2, px: 2 }}
        />
      </Box>

      {/* Alert Banner - Reference for width and style */}
      {activeAssignments > 0 && (
        <Alert 
          severity="info"
          icon={<AssignmentIcon sx={{ fontSize: 32 }} />}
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
          {activeAssignments} active assignment(s) in progress
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={4} sx={{ mb: 5 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, width: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar sx={{ bgcolor: '#1976d2', width: 80, height: 80 }}>
                  <AssignmentIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Total
                  </Typography>
                  <Typography variant="h1" sx={{ fontWeight: 600, fontSize: '4rem', lineHeight: 1, color: '#1976d2' }}>
                    {assignments.length}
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
                  <ScheduleIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Assigned
                  </Typography>
                  <Typography variant="h1" sx={{ fontWeight: 600, fontSize: '4rem', lineHeight: 1, color: '#f39c12' }}>
                    {assignments.filter(a => a.status === 'assigned').length}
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
                <Avatar sx={{ bgcolor: '#3498db', width: 80, height: 80 }}>
                  <LocationIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    In Progress
                  </Typography>
                  <Typography variant="h1" sx={{ fontWeight: 600, fontSize: '4rem', lineHeight: 1, color: '#3498db' }}>
                    {assignments.filter(a => a.status === 'in-progress').length}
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
                  <CompletedIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Completed
                  </Typography>
                  <Typography variant="h1" sx={{ fontWeight: 600, fontSize: '4rem', lineHeight: 1, color: '#2ecc71' }}>
                    {assignments.filter(a => a.status === 'completed').length}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {loading && <LinearProgress sx={{ mb: 3, height: 8, borderRadius: 4 }} />}

      {/* Assignment Cards - Full width matching alert banner */}
      <Grid container spacing={3}>
        {assignments.map((assignment) => (
          <Grid item xs={12} key={assignment.id} sx={{ width: '100%' }}>
            <Card sx={{ 
              borderRadius: 3,
              width: '100%',
              borderLeft: '8px solid',
              borderLeftColor: assignment.status === 'completed' ? '#2ecc71' :
                             assignment.status === 'in-progress' ? '#3498db' : '#f39c12',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': { 
                transform: 'translateY(-2px)', 
                boxShadow: 6 
              }
            }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                  {/* Status Icon */}
                  <Avatar sx={{ 
                    bgcolor: assignment.status === 'completed' ? 'success.light' : 
                            assignment.status === 'in-progress' ? 'info.light' : 'warning.light',
                    width: 80, 
                    height: 80,
                  }}>
                    {getStatusIcon(assignment.status)}
                  </Avatar>

                  {/* Content */}
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                      <Typography variant="h5" sx={{ fontWeight: 600, fontSize: '1.8rem' }}>
                        {assignment.type} Emergency
                      </Typography>
                      <Chip 
                        label={assignment.emergencyId} 
                        variant="outlined" 
                        size="medium"
                        sx={{ fontSize: '0.9rem', py: 1.5 }}
                      />
                      <Chip 
                        label={assignment.status} 
                        color={getStatusColor(assignment.status)} 
                        size="medium"
                        sx={{ fontSize: '0.9rem', py: 1.5 }}
                      />
                    </Box>

                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6} lg={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <PersonIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Rescuer
                            </Typography>
                            <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                              {assignment.rescuer}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              {assignment.rescuerTeam}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={6} lg={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <LocationIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Location
                            </Typography>
                            <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                              {assignment.location}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={6} lg={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <ScheduleIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Assigned
                            </Typography>
                            <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                              {new Date(assignment.assignedAt).toLocaleTimeString()}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      {assignment.eta && (
                        <Grid item xs={12} md={6} lg={3}>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                            <ScheduleIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                            <Box>
                              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                                ETA
                              </Typography>
                              <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                                {assignment.eta}
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                      )}
                    </Grid>

                    {assignment.completedAt && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                        <CompletedIcon sx={{ fontSize: 20, color: 'success.main' }} />
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '1rem' }}>
                          Completed: {new Date(assignment.completedAt).toLocaleString()}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {/* Action Button */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {assignment.status === 'assigned' && (
                      <Button 
                        variant="contained" 
                        color="warning" 
                        startIcon={<LocationIcon />}
                        sx={{ 
                          minWidth: 140,
                          py: 1.5,
                          fontSize: '1rem',
                          borderRadius: 2
                        }}
                      >
                        Track Rescuer
                      </Button>
                    )}
                    {assignment.status === 'in-progress' && (
                      <Button 
                        variant="contained" 
                        color="success" 
                        startIcon={<CompletedIcon />}
                        sx={{ 
                          minWidth: 140,
                          py: 1.5,
                          fontSize: '1rem',
                          borderRadius: 2
                        }}
                      >
                        Mark Complete
                      </Button>
                    )}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Empty State */}
      {assignments.length === 0 && !loading && (
        <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 3, width: '100%' }}>
          <AssignmentIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 3 }} />
          <Typography variant="h3" color="text.secondary" gutterBottom sx={{ fontSize: '2rem' }}>
            No assignments found
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontSize: '1.2rem' }}>
            New assignments will appear here when emergencies are assigned to rescuers
          </Typography>
        </Paper>
      )}
    </Box>
  );
}