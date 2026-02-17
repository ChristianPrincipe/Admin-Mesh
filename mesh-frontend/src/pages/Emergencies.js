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
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from '@mui/material';
import {
  Emergency as EmergencyIcon,
  Person as PersonIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  Assignment as AssignmentIcon,
  DirectionsRun as RescuerIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';

export default function Emergencies({ nodes = [] }) {
  const [emergencies, setEmergencies] = useState([]);
  const [selectedEmergency, setSelectedEmergency] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [assignStep, setAssignStep] = useState(0);
  const [selectedRescuer, setSelectedRescuer] = useState(null);
  const [eta, setEta] = useState('');
  const [loading, setLoading] = useState(true);

  // Mock emergencies - replace with actual API calls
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
          location: { lat: 7.9047, lng: 125.0989, address: 'Brgy. Poblacion, Valencia City' },
          timestamp: new Date().toISOString(),
          description: 'Person unconscious, needs immediate medical attention',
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
          location: { lat: 7.9156, lng: 125.1050, address: 'Brgy. Lourdes, Valencia City' },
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
          location: { lat: 7.9306, lng: 125.0978, address: 'Brgy. San Jose, Valencia City' },
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          description: 'Person trapped in collapsed structure',
          assignedRescuer: 'John Smith',
          eta: '15 minutes',
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  // Mock rescuers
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

  const handleNext = () => {
    setAssignStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setAssignStep((prev) => prev - 1);
  };

  const handleConfirmAssignment = () => {
    // Update emergency with assigned rescuer and ETA
    const updatedEmergencies = emergencies.map(emp => 
      emp.id === selectedEmergency.id 
        ? { ...emp, assignedRescuer: selectedRescuer.name, eta, status: 'assigned' }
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

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Active Emergencies
      </Typography>

      {emergencies.filter(e => e.status === 'active').length > 0 && (
        <Alert severity="error" sx={{ mb: 3 }} icon={<EmergencyIcon />}>
          {emergencies.filter(e => e.status === 'active').length} active emergencies require immediate attention!
        </Alert>
      )}

      <Grid container spacing={3}>
        {emergencies.map((emergency) => (
          <Grid item xs={12} key={emergency.id}>
            <Card sx={{ 
              borderLeft: '6px solid',
              borderLeftColor: emergency.status === 'active' ? '#e74c3c' : 
                             emergency.status === 'assigned' ? '#f39c12' : '#27ae60'
            }}>
              <CardContent>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={8}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Avatar sx={{ bgcolor: 'error.light' }}>
                        <EmergencyIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="h6">
                          {emergency.type} Emergency - {emergency.nodeId}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                          <Chip 
                            label={`Priority: ${emergency.priority}`}
                            color={getPriorityColor(emergency.priority)}
                            size="small"
                          />
                          <Chip 
                            label={`Status: ${emergency.status}`}
                            color={getStatusColor(emergency.status)}
                            size="small"
                          />
                        </Box>
                      </Box>
                    </Box>

                    <Typography variant="body1" paragraph>
                      {emergency.description}
                    </Typography>

                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <PersonIcon fontSize="small" color="action" />
                          <Typography variant="body2">
                            {emergency.reporter} - {emergency.contact}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationIcon fontSize="small" color="action" />
                          <Typography variant="body2">
                            {emergency.location.address}
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <ScheduleIcon fontSize="small" color="action" />
                          <Typography variant="body2">
                            Reported: {new Date(emergency.timestamp).toLocaleString()}
                          </Typography>
                        </Box>
                      </Grid>
                      {emergency.assignedRescuer && (
                        <Grid item xs={12} sm={6}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <RescuerIcon fontSize="small" color="action" />
                            <Typography variant="body2">
                              Assigned to: {emergency.assignedRescuer} (ETA: {emergency.eta})
                            </Typography>
                          </Box>
                        </Grid>
                      )}
                    </Grid>
                  </Grid>

                  <Grid item xs={12} md={4} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                    {emergency.status === 'active' ? (
                      <Button
                        variant="contained"
                        color="error"
                        size="large"
                        startIcon={<AssignmentIcon />}
                        onClick={() => handleAssignRescuer(emergency)}
                        sx={{ minWidth: 200 }}
                      >
                        Assign Rescuer
                      </Button>
                    ) : emergency.status === 'assigned' ? (
                      <Button
                        variant="contained"
                        color="warning"
                        size="large"
                        startIcon={<RescuerIcon />}
                        sx={{ minWidth: 200 }}
                      >
                        Track Rescuer
                      </Button>
                    ) : null}
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Assignment Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <EmergencyIcon color="error" />
            <Typography variant="h6">Assign Rescuer to Emergency</Typography>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {selectedEmergency && (
            <Stepper activeStep={assignStep} orientation="vertical">
              <Step>
                <StepLabel>Select Rescuer</StepLabel>
                <StepContent>
                  <FormControl component="fieldset">
                    <RadioGroup
                      value={selectedRescuer?.id || ''}
                      onChange={(e) => {
                        const rescuer = rescuers.find(r => r.id === parseInt(e.target.value));
                        setSelectedRescuer(rescuer);
                      }}
                    >
                      {rescuers.map((rescuer) => (
                        <FormControlLabel
                          key={rescuer.id}
                          value={rescuer.id}
                          control={<Radio />}
                          label={
                            <Box>
                              <Typography variant="body1">{rescuer.name}</Typography>
                              <Typography variant="caption" color="text.secondary">
                                {rescuer.team} - {rescuer.location}
                              </Typography>
                            </Box>
                          }
                          disabled={rescuer.status !== 'available'}
                        />
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <Box sx={{ mt: 2 }}>
                    <Button
                      variant="contained"
                      onClick={handleNext}
                      disabled={!selectedRescuer}
                    >
                      Next
                    </Button>
                  </Box>
                </StepContent>
              </Step>

              <Step>
                <StepLabel>Calculate ETA</StepLabel>
                <StepContent>
                  <Typography variant="body2" gutterBottom>
                    Estimated Time of Arrival (ETA)
                  </Typography>
                  <RadioGroup value={eta} onChange={(e) => setEta(e.target.value)}>
                    <FormControlLabel value="5 minutes" control={<Radio />} label="5 minutes" />
                    <FormControlLabel value="10 minutes" control={<Radio />} label="10 minutes" />
                    <FormControlLabel value="15 minutes" control={<Radio />} label="15 minutes" />
                    <FormControlLabel value="20 minutes" control={<Radio />} label="20 minutes" />
                    <FormControlLabel value="30 minutes" control={<Radio />} label="30 minutes" />
                  </RadioGroup>
                  <TextField
                    fullWidth
                    placeholder="Or enter custom ETA"
                    value={eta}
                    onChange={(e) => setEta(e.target.value)}
                    sx={{ mt: 2 }}
                  />
                  <Box sx={{ mt: 2 }}>
                    <Button
                      variant="contained"
                      onClick={handleNext}
                      disabled={!eta}
                      sx={{ mr: 1 }}
                    >
                      Next
                    </Button>
                    <Button onClick={handleBack}>
                      Back
                    </Button>
                  </Box>
                </StepContent>
              </Step>

              <Step>
                <StepLabel>Confirm Assignment</StepLabel>
                <StepContent>
                  <Paper sx={{ p: 2, bgcolor: '#f8f9fa' }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Assignment Summary
                    </Typography>
                    <Typography variant="body2">
                      <strong>Emergency:</strong> {selectedEmergency.type} at {selectedEmergency.location.address}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Rescuer:</strong> {selectedRescuer?.name} ({selectedRescuer?.team})
                    </Typography>
                    <Typography variant="body2">
                      <strong>ETA:</strong> {eta}
                    </Typography>
                  </Paper>
                  <Box sx={{ mt: 2 }}>
                    <Button
                      variant="contained"
                      color="success"
                      onClick={handleConfirmAssignment}
                      sx={{ mr: 1 }}
                    >
                      Confirm Assignment
                    </Button>
                    <Button onClick={handleBack}>
                      Back
                    </Button>
                  </Box>
                </StepContent>
              </Step>
            </Stepper>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}