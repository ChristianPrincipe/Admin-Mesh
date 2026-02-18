import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  Person as PersonIcon,
  DirectionsRun as RescuerIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  Add as AddIcon,
  Search as SearchIcon,
  Info as InfoIcon,
} from '@mui/icons-material';

export default function Rescuers() {
  const [rescuers, setRescuers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [teamFilter, setTeamFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    setTimeout(() => {
      setRescuers([
        {
          id: 1,
          name: 'John Smith',
          team: 'Search & Rescue',
          status: 'available',
          location: 'Station 1',
          phone: '09123456789',
          email: 'john.smith@cdrrmo.gov',
          currentAssignment: null,
          lastActive: new Date().toISOString(),
          skills: ['First Aid', 'Rope Rescue', 'K9 Handling'],
        },
        {
          id: 2,
          name: 'Maria Garcia',
          team: 'Medical',
          status: 'on-duty',
          location: 'Station 2',
          phone: '09987654321',
          email: 'maria.garcia@cdrrmo.gov',
          currentAssignment: 'Emergency #123',
          lastActive: new Date(Date.now() - 1800000).toISOString(),
          skills: ['Emergency Medicine', 'Triage', 'CPR'],
        },
        {
          id: 3,
          name: 'James Wilson',
          team: 'Fire',
          status: 'available',
          location: 'Fire Station',
          phone: '09123456788',
          email: 'james.wilson@cdrrmo.gov',
          currentAssignment: null,
          lastActive: new Date(Date.now() - 3600000).toISOString(),
          skills: ['Fire Suppression', 'HAZMAT', 'Rescue'],
        },
        {
          id: 4,
          name: 'Anna Santos',
          team: 'Medical',
          status: 'off-duty',
          location: 'Station 1',
          phone: '09123456787',
          email: 'anna.santos@cdrrmo.gov',
          currentAssignment: null,
          lastActive: new Date(Date.now() - 86400000).toISOString(),
          skills: ['Emergency Medicine', 'Pediatric Care'],
        },
        {
          id: 5,
          name: 'Robert Chen',
          team: 'Search & Rescue',
          status: 'available',
          location: 'Station 3',
          phone: '09123456786',
          email: 'robert.chen@cdrrmo.gov',
          currentAssignment: null,
          lastActive: new Date(Date.now() - 7200000).toISOString(),
          skills: ['Swift Water Rescue', 'Technical Rescue', 'First Aid'],
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredRescuers = rescuers.filter(rescuer => {
    const matchesSearch = searchTerm === '' || 
      rescuer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rescuer.team.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rescuer.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesTeam = teamFilter === 'all' || rescuer.team === teamFilter;
    const matchesStatus = statusFilter === 'all' || rescuer.status === statusFilter;
    
    return matchesSearch && matchesTeam && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'available': return 'success';
      case 'on-duty': return 'warning';
      case 'off-duty': return 'error';
      default: return 'default';
    }
  };

  const availableCount = rescuers.filter(r => r.status === 'available').length;
  const onDutyCount = rescuers.filter(r => r.status === 'on-duty').length;
  const offDutyCount = rescuers.filter(r => r.status === 'off-duty').length;

  return (
    <Box sx={{ maxWidth: '1800px', mx: 'auto', px: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: '2.5rem' }}>
          Rescue Team Management
        </Typography>
        <Chip 
          label={`${availableCount} Available`}
          color="success"
          sx={{ fontSize: '1.1rem', py: 2, px: 2 }}
        />
      </Box>

      {/* Stats Cards - Matching alert width */}
      <Grid container spacing={4} sx={{ mb: 5 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3, width: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar sx={{ bgcolor: '#1976d2', width: 80, height: 80 }}>
                  <PersonIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Total Rescuers
                  </Typography>
                  <Typography variant="h1" sx={{ 
                    fontWeight: 600, 
                    fontSize: '4rem',
                    lineHeight: 1,
                    color: '#1976d2'
                  }}>
                    {rescuers.length}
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
                  <PersonIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Available
                  </Typography>
                  <Typography variant="h1" sx={{ 
                    fontWeight: 600, 
                    fontSize: '4rem',
                    lineHeight: 1,
                    color: '#2ecc71'
                  }}>
                    {availableCount}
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
                  <RescuerIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    On Duty
                  </Typography>
                  <Typography variant="h1" sx={{ 
                    fontWeight: 600, 
                    fontSize: '4rem',
                    lineHeight: 1,
                    color: '#f39c12'
                  }}>
                    {onDutyCount}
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
                  <PersonIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Box>
                  <Typography color="text.secondary" variant="h6" sx={{ fontSize: '1.2rem', mb: 1 }}>
                    Off Duty
                  </Typography>
                  <Typography variant="h1" sx={{ 
                    fontWeight: 600, 
                    fontSize: '4rem',
                    lineHeight: 1,
                    color: '#e74c3c'
                  }}>
                    {offDutyCount}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters - Full width */}
      <Paper sx={{ p: 4, mb: 4, borderRadius: 3, width: '100%' }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search rescuers..."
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
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel sx={{ fontSize: '1.2rem' }}>Team</InputLabel>
              <Select
                value={teamFilter}
                label="Team"
                onChange={(e) => setTeamFilter(e.target.value)}
                sx={{ fontSize: '1.2rem' }}
              >
                <MenuItem value="all" sx={{ fontSize: '1.2rem', py: 1.5 }}>All Teams</MenuItem>
                <MenuItem value="Search & Rescue" sx={{ fontSize: '1.2rem', py: 1.5 }}>Search & Rescue</MenuItem>
                <MenuItem value="Medical" sx={{ fontSize: '1.2rem', py: 1.5 }}>Medical</MenuItem>
                <MenuItem value="Fire" sx={{ fontSize: '1.2rem', py: 1.5 }}>Fire</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel sx={{ fontSize: '1.2rem' }}>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => setStatusFilter(e.target.value)}
                sx={{ fontSize: '1.2rem' }}
              >
                <MenuItem value="all" sx={{ fontSize: '1.2rem', py: 1.5 }}>All Status</MenuItem>
                <MenuItem value="available" sx={{ fontSize: '1.2rem', py: 1.5 }}>Available</MenuItem>
                <MenuItem value="on-duty" sx={{ fontSize: '1.2rem', py: 1.5 }}>On Duty</MenuItem>
                <MenuItem value="off-duty" sx={{ fontSize: '1.2rem', py: 1.5 }}>Off Duty</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<AddIcon sx={{ fontSize: 28 }} />}
              sx={{ py: 2, fontSize: '1.2rem', borderRadius: 2 }}
            >
              Add Rescuer
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {loading && <LinearProgress sx={{ mb: 3, height: 8, borderRadius: 4 }} />}

      {/* Rescuers Cards - Full width matching alert banner */}
      <Grid container spacing={3}>
        {filteredRescuers.map((rescuer) => (
          <Grid item xs={12} key={rescuer.id} sx={{ width: '100%' }}>
            <Card sx={{ 
              borderRadius: 3,
              width: '100%',
              borderLeft: '8px solid',
              borderLeftColor: rescuer.status === 'available' ? '#2ecc71' :
                             rescuer.status === 'on-duty' ? '#f39c12' : '#e74c3c',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': { 
                transform: 'translateY(-2px)', 
                boxShadow: 6 
              }
            }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3 }}>
                  {/* Avatar */}
                  <Avatar sx={{ 
                    width: 80, 
                    height: 80, 
                    bgcolor: `${getStatusColor(rescuer.status)}.light`,
                  }}>
                    <PersonIcon sx={{ fontSize: 40 }} />
                  </Avatar>
                  
                  {/* Content */}
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                      <Typography variant="h5" sx={{ fontWeight: 600, fontSize: '1.8rem' }}>
                        {rescuer.name}
                      </Typography>
                      <Chip
                        label={rescuer.status}
                        color={getStatusColor(rescuer.status)}
                        size="medium"
                        sx={{ fontSize: '1rem', py: 1.5 }}
                      />
                    </Box>

                    <Typography variant="h6" color="text.secondary" sx={{ fontSize: '1.2rem', mb: 3 }}>
                      {rescuer.team}
                    </Typography>

                    <Grid container spacing={3} sx={{ mb: 3 }}>
                      <Grid item xs={12} md={6} lg={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <LocationIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Location
                            </Typography>
                            <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                              {rescuer.location}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={6} lg={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <PhoneIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Phone
                            </Typography>
                            <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                              {rescuer.phone}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={6} lg={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <EmailIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Email
                            </Typography>
                            <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 500, wordBreak: 'break-all' }}>
                              {rescuer.email}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>

                      <Grid item xs={12} md={6} lg={3}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <RescuerIcon sx={{ fontSize: 24, color: 'text.secondary', mt: 0.5 }} />
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                              Last Active
                            </Typography>
                            <Typography variant="h6" sx={{ fontSize: '1.2rem', fontWeight: 500 }}>
                              {new Date(rescuer.lastActive).toLocaleTimeString()}
                            </Typography>
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>

                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                      {rescuer.skills.map((skill, index) => (
                        <Chip
                          key={index}
                          label={skill}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.9rem', py: 1 }}
                        />
                      ))}
                    </Box>

                    {rescuer.currentAssignment && (
                      <Alert 
                        severity="info" 
                        icon={<InfoIcon />}
                        sx={{ 
                          mt: 2,
                          '& .MuiAlert-message': { fontSize: '1rem' }
                        }}
                      >
                        Currently assigned to: <strong>{rescuer.currentAssignment}</strong>
                      </Alert>
                    )}
                  </Box>

                  {/* Action Button */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Button 
                      variant="outlined" 
                      sx={{ 
                        minWidth: 120,
                        py: 1.5,
                        fontSize: '1rem',
                        borderRadius: 2
                      }}
                    >
                      View Details
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Empty State */}
      {filteredRescuers.length === 0 && !loading && (
        <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 3, width: '100%' }}>
          <PersonIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 3 }} />
          <Typography variant="h3" color="text.secondary" gutterBottom sx={{ fontSize: '2rem' }}>
            No rescuers found
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontSize: '1.2rem' }}>
            Try adjusting your search or filter criteria
          </Typography>
        </Paper>
      )}
    </Box>
  );
}