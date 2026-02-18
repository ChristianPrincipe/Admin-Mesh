import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Stepper,
  Step,
  StepLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Stack,
} from '@mui/material';
import {
  Emergency as EmergencyIcon,
  Person as PersonIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  Assignment as AssignmentIcon,
  DirectionsRun as RescuerIcon,
  LocalFireDepartment as FireIcon,
  MedicalServices as MedicalIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

export default function Emergencies() {
  const [emergencies, setEmergencies] = useState([]);
  const [selectedEmergency, setSelectedEmergency] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [assignStep, setAssignStep] = useState(0);
  const [selectedRescuer, setSelectedRescuer] = useState(null);
  const [eta, setEta] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setEmergencies([
        {
          id: 1,
          nodeId: 'NODE-001',
          type: 'Medical',
          status: 'active',
          priority: 'critical',
          reporter: 'Juan Dela Cruz',
          contact: '09123456789',
          location: { address: 'Brgy. Poblacion, Valencia City' },
          timestamp: new Date().toISOString(),
          description: 'Person unconscious, needs immediate medical attention.',
          assignedRescuer: null,
          eta: null,
        },
        {
          id: 2,
          nodeId: 'NODE-003',
          type: 'Fire',
          status: 'active',
          priority: 'high',
          reporter: 'Maria Santos',
          contact: '09987654321',
          location: { address: 'Brgy. Lourdes, Valencia City' },
          timestamp: new Date(Date.now() - 1800000).toISOString(),
          description: 'Residential fire, needs fire truck',
          assignedRescuer: null,
          eta: null,
        },
        {
          id: 3,
          nodeId: 'NODE-002',
          type: 'Rescue',
          status: 'assigned',
          priority: 'medium',
          reporter: 'Pedro Reyes',
          contact: '09123456788',
          location: { address: 'Brgy. San Jose, Valencia City' },
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          description: 'Person trapped in collapsed structure',
          assignedRescuer: 'John Smith',
          eta: '15 min',
        },
        {
          id: 4,
          nodeId: 'NODE-004',
          type: 'Accident',
          status: 'active',
          priority: 'high',
          reporter: 'Ana Lopez',
          contact: '09123456787',
          location: { address: 'Brgy. Cathedral, Valencia City' },
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          description: 'Vehicle accident with injuries',
          assignedRescuer: null,
          eta: null,
        },
        {
          id: 5,
          nodeId: 'NODE-005',
          type: 'Medical',
          status: 'active',
          priority: 'medium',
          reporter: 'Jose Rizal',
          contact: '09123456786',
          location: { address: 'Brgy. Batangan, Valencia City' },
          timestamp: new Date(Date.now() - 10800000).toISOString(),
          description: 'Elderly person needs medical assistance',
          assignedRescuer: null,
          eta: null,
        },
      ]);
    }, 1000);
  }, []);

  const rescuers = [
    { id: 1, name: 'John Smith', team: 'Search & Rescue', status: 'available', location: 'Station 1' },
    { id: 2, name: 'Maria Garcia', team: 'Medical', status: 'available', location: 'Station 2' },
    { id: 3, name: 'James Wilson', team: 'Fire', status: 'on-call', location: 'Fire Station' },
    { id: 4, name: 'Anna Santos', team: 'Medical', status: 'available', location: 'Station 1' },
  ];

  const handleAssignRescuer = (emergency) => {
    setSelectedEmergency(emergency);
    setAssignStep(0);
    setSelectedRescuer(null);
    setEta('');
    setOpenDialog(true);
  };

  const handleNext = () => setAssignStep((prev) => prev + 1);
  const handleBack = () => setAssignStep((prev) => prev - 1);

  const handleConfirmAssignment = () => {
    const updatedEmergencies = emergencies.map(emp => 
      emp.id === selectedEmergency.id 
        ? { ...emp, assignedRescuer: selectedRescuer.name, eta: eta + ' min', status: 'assigned' }
        : emp
    );
    setEmergencies(updatedEmergencies);
    setOpenDialog(false);
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'critical': return 'error';
      case 'high': return 'warning';
      case 'medium': return 'info';
      default: return 'default';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'error';
      case 'assigned': return 'warning';
      case 'resolved': return 'success';
      default: return 'default';
    }
  };

  const getEmergencyIcon = (type) => {
    switch(type?.toLowerCase()) {
      case 'fire': return <FireIcon />;
      case 'medical': return <MedicalIcon />;
      default: return <WarningIcon />;
    }
  };

  const activeCount = emergencies.filter(e => e.status === 'active').length;

  return (
    <Box sx={{ maxWidth: '1800px', mx: 'auto', px: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: '2.5rem' }}>
          Emergency Management
        </Typography>
        <Chip 
          label={`${activeCount} Active`}
          color="error"
          sx={{ fontSize: '1.1rem', py: 2, px: 2 }}
        />
      </Box>

      {/* Alert Banner - Reference for width and style */}
      {activeCount > 0 && (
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
          {activeCount} active emergency/ies require immediate attention!
        </Alert>
      )}

      {/* Emergency Cards - Full width matching alert banner exactly */}
      <Grid container spacing={3}>
        {emergencies.map((emergency) => (
          <Grid item xs={12} key={emergency.id} sx={{ width: '100%' }}>
            <Card sx={{ 
              borderRadius: 3,
              width: '100%',
              borderLeft: '8px solid',
              borderLeftColor: emergency.status === 'active' ? '#e74c3c' : 
                             emergency.status === 'assigned' ? '#f39c12' : '#27ae60',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': { 
                transform: 'translateY(-2px)', 
                boxShadow: 6 
              }
            }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                  {/* Icon */}
                  <Avatar sx={{ 
                    bgcolor: emergency.status === 'active' ? 'error.light' : 
                            emergency.status === 'assigned' ? 'warning.light' : 'success.light',
                    width: 80, 
                    height: 80 
                  }}>
                    {getEmergencyIcon(emergency.type)}
                  </Avatar>

                  {/* Content */}
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                      <Typography variant="h5" sx={{ fontWeight: 600, fontSize: '1.8rem' }}>
                        {emergency.type} Emergency
                      </Typography>
                      <Chip
                        label={emergency.priority}
                        color={getPriorityColor(emergency.priority)}
                        size="medium"
                        sx={{ fontSize: '0.9rem', py: 1.5 }}
                      />
                      <Chip
                        label={emergency.status}
                        color={getStatusColor(emergency.status)}
                        size="medium"
                        sx={{ fontSize: '0.9rem', py: 1.5 }}
                      />
                      <Chip
                        label={emergency.nodeId}
                        size="medium"
                        variant="outlined"
                        sx={{ fontSize: '0.9rem', py: 1.5 }}
                      />
                    </Box>

                    <Typography color="text.secondary" sx={{ mb: 3, fontSize: '1.1rem' }}>
                      {emergency.description}
                    </Typography>

                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <PersonIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Reporter
                            </Typography>
                            <Typography variant="body1" sx={{ fontSize: '1.1rem', fontWeight: 500 }}>
                              {emergency.reporter}
                            </Typography>
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              {emergency.contact}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} sm={6} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <LocationIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Location
                            </Typography>
                            <Typography variant="body1" sx={{ fontSize: '1.1rem', fontWeight: 500 }}>
                              {emergency.location.address}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} sm={6} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <ScheduleIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Reported
                            </Typography>
                            <Typography variant="body1" sx={{ fontSize: '1.1rem', fontWeight: 500 }}>
                              {new Date(emergency.timestamp).toLocaleTimeString()}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} sm={6} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <RescuerIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Assigned To
                            </Typography>
                            <Typography variant="body1" sx={{ fontSize: '1.1rem', fontWeight: 500 }}>
                              {emergency.assignedRescuer || 'Unassigned'}
                            </Typography>
                            {emergency.eta && (
                              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                                ETA: {emergency.eta}
                              </Typography>
                            )}
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* Action Button */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {emergency.status === 'active' ? (
                      <Button
                        variant="contained"
                        color="error"
                        startIcon={<AssignmentIcon />}
                        onClick={() => handleAssignRescuer(emergency)}
                        sx={{ 
                          minWidth: 160,
                          py: 1.5,
                          fontSize: '1rem',
                          borderRadius: 2,
                        }}
                      >
                        Assign Rescuer
                      </Button>
                    ) : (
                      <Button
                        variant="contained"
                        color="warning"
                        startIcon={<RescuerIcon />}
                        sx={{ 
                          minWidth: 160,
                          py: 1.5,
                          fontSize: '1rem',
                          borderRadius: 2,
                        }}
                      >
                        Track Rescuer
                      </Button>
                    )}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Assignment Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontSize: '1.5rem', py: 3 }}>Assign Rescuer</DialogTitle>
        <DialogContent dividers sx={{ p: 3 }}>
          <Stepper activeStep={assignStep} sx={{ mb: 3 }}>
            <Step><StepLabel>Select Rescuer</StepLabel></Step>
            <Step><StepLabel>Enter ETA</StepLabel></Step>
          </Stepper>

          {assignStep === 0 && (
            <FormControl component="fieldset" fullWidth>
              <RadioGroup
                value={selectedRescuer?.id || ''}
                onChange={(e) => {
                  const rescuer = rescuers.find(r => r.id === parseInt(e.target.value));
                  setSelectedRescuer(rescuer);
                }}
              >
                <Stack spacing={2}>
                  {rescuers.map((rescuer) => (
                    <Paper key={rescuer.id} variant="outlined" sx={{ p: 2 }}>
                      <FormControlLabel 
                        value={rescuer.id} 
                        control={<Radio />} 
                        label={
                          <Box sx={{ ml: 1 }}>
                            <Typography variant="subtitle1">{rescuer.name}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {rescuer.team} • {rescuer.location}
                            </Typography>
                            <Chip 
                              label={rescuer.status} 
                              size="small"
                              color={rescuer.status === 'available' ? 'success' : 'warning'}
                              sx={{ mt: 1 }}
                            />
                          </Box>
                        }
                        sx={{ alignItems: 'flex-start' }}
                      />
                    </Paper>
                  ))}
                </Stack>
              </RadioGroup>
            </FormControl>
          )}

          {assignStep === 1 && (
            <Box sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Estimated Time of Arrival (minutes)"
                type="number"
                value={eta}
                onChange={(e) => setEta(e.target.value)}
                placeholder="e.g., 15"
                InputProps={{
                  sx: { py: 1.5, fontSize: '1.1rem' }
                }}
                InputLabelProps={{
                  sx: { fontSize: '1.1rem' }
                }}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button onClick={() => setOpenDialog(false)} size="large">Cancel</Button>
          {assignStep === 0 ? (
            <Button 
              variant="contained" 
              onClick={handleNext}
              disabled={!selectedRescuer}
              size="large"
            >
              Next
            </Button>
          ) : (
            <Button 
              variant="contained" 
              onClick={handleConfirmAssignment}
              disabled={!eta}
              size="large"
            >
              Confirm
            </Button>
          )}
          {assignStep === 1 && (
            <Button onClick={handleBack} size="large">Back</Button>
          )}
        </DialogActions>
      </Dialog>

      {/* Empty State */}
      {emergencies.length === 0 && (
        <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 3, width: '100%' }}>
          <EmergencyIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 3 }} />
          <Typography variant="h3" color="text.secondary" gutterBottom sx={{ fontSize: '2rem' }}>
            No emergencies
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontSize: '1.2rem' }}>
            All clear! No active emergencies at this time.
          </Typography>
        </Paper>
      )}
    </Box>
  );
}