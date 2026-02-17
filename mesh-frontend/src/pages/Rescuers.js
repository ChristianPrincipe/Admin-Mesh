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
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  IconButton,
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
  CheckCircle as AvailableIcon,
  Cancel as UnavailableIcon,
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';

export default function Rescuers() {
  const [rescuers, setRescuers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [teamFilter, setTeamFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // Mock data - replace with actual API calls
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

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Rescue Team Management
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>Total Rescuers</Typography>
              <Typography variant="h3">{rescuers.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderLeft: '4px solid #2ecc71' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>Available</Typography>
              <Typography variant="h3" sx={{ color: '#2ecc71' }}>{availableCount}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderLeft: '4px solid #f39c12' }}>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>On Duty</Typography>
              <Typography variant="h3" sx={{ color: '#f39c12' }}>{onDutyCount}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>Teams</Typography>
              <Typography variant="h3">3</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search rescuers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Team</InputLabel>
              <Select
                value={teamFilter}
                label="Team"
                onChange={(e) => setTeamFilter(e.target.value)}
              >
                <MenuItem value="all">All Teams</MenuItem>
                <MenuItem value="Search & Rescue">Search & Rescue</MenuItem>
                <MenuItem value="Medical">Medical</MenuItem>
                <MenuItem value="Fire">Fire</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="available">Available</MenuItem>
                <MenuItem value="on-duty">On Duty</MenuItem>
                <MenuItem value="off-duty">Off Duty</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<AddIcon />}
            >
              Add Rescuer
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {loading && <LinearProgress sx={{ mb: 2 }} />}

      {/* Rescuers List */}
      <Grid container spacing={3}>
        {filteredRescuers.map((rescuer) => (
          <Grid item xs={12} md={6} key={rescuer.id}>
            <Card sx={{ 
              transition: 'transform 0.2s',
              '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
            }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Avatar sx={{ width: 64, height: 64, bgcolor: `${getStatusColor(rescuer.status)}.light` }}>
                    <PersonIcon sx={{ fontSize: 32 }} />
                  </Avatar>
                  
                  <Box sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography variant="h6">{rescuer.name}</Typography>
                      <Chip
                        label={rescuer.status}
                        size="small"
                        color={getStatusColor(rescuer.status)}
                      />
                    </Box>

                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {rescuer.team}
                    </Typography>

                    <Grid container spacing={1} sx={{ mt: 1 }}>
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LocationIcon fontSize="small" color="action" />
                          <Typography variant="body2">{rescuer.location}</Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <PhoneIcon fontSize="small" color="action" />
                          <Typography variant="body2">{rescuer.phone}</Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <EmailIcon fontSize="small" color="action" />
                          <Typography variant="body2">{rescuer.email}</Typography>
                        </Box>
                      </Grid>
                    </Grid>

                    <Box sx={{ mt: 2 }}>
                      <Typography variant="caption" color="text.secondary">
                        Skills:
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mt: 0.5 }}>
                        {rescuer.skills.map((skill, index) => (
                          <Chip
                            key={index}
                            label={skill}
                            size="small"
                            variant="outlined"
                          />
                        ))}
                      </Box>
                    </Box>

                    {rescuer.currentAssignment && (
                      <Alert severity="info" sx={{ mt: 2 }} icon={<RescuerIcon />}>
                        Currently assigned to: {rescuer.currentAssignment}
                      </Alert>
                    )}

                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2 }}>
                      <Button size="small" variant="outlined">
                        View Details
                      </Button>
                      {rescuer.status === 'available' && (
                        <Button size="small" variant="contained" color="success">
                          Assign to Emergency
                        </Button>
                      )}
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}