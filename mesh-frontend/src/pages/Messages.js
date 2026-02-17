import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  Button,
  Alert,
  Divider,
  Skeleton
} from '@mui/material';
import {
  Search as SearchIcon,
  Message as MessageIcon,
  Warning as WarningIcon,
  Refresh as RefreshIcon,
  Emergency as EmergencyIcon,
} from '@mui/icons-material';
import messageService from '../services/messageService'; // Import the service

export default function Messages({ limit, showOnlyDistress = false }) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch real messages from API
  useEffect(() => {
    fetchMessages();
    
    // Poll for new messages every 30 seconds (only if not in limit mode)
    if (!limit) {
      const interval = setInterval(fetchMessages, 30000);
      return () => clearInterval(interval);
    }
  }, [limit]);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Use the messageService to fetch messages
      let data = await messageService.getAllMessages();
      
      // If showOnlyDistress is true, filter only distress messages
      if (showOnlyDistress) {
        data = data.filter(msg => msg.type === 'distress' || msg.type === 'emergency');
      }
      
      // Cache the messages for offline use
      messageService.cacheMessages(data);
      
      setMessages(data);
    } catch (error) {
      console.error('Error fetching messages:', error);
      setError('Failed to load messages. Please try again.');
      
      // Try to load from cache
      const cachedMessages = localStorage.getItem('cachedMessages');
      if (cachedMessages) {
        setMessages(JSON.parse(cachedMessages));
        setError('Showing cached messages. Connect to internet for updates.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Filter messages based on search and filters
  const filteredMessages = messages
    .filter(msg => {
      if (filterType !== 'all' && msg.type !== filterType) return false;
      if (searchTerm) {
        return (msg.content || msg.message || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
               (msg.sender || msg.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
               (msg.nodeId || msg.node_id || '').toLowerCase().includes(searchTerm.toLowerCase());
      }
      return true;
    })
    .slice(0, limit || undefined);

  const getMessageIcon = (type) => {
    switch(type?.toLowerCase()) {
      case 'distress':
      case 'emergency':
        return <EmergencyIcon sx={{ color: '#e74c3c' }} />;
      case 'warning':
        return <WarningIcon sx={{ color: '#f39c12' }} />;
      default:
        return <MessageIcon sx={{ color: '#3498db' }} />;
    }
  };

  const getMessageColor = (type) => {
    switch(type?.toLowerCase()) {
      case 'distress':
      case 'emergency':
        return 'error';
      case 'warning':
        return 'warning';
      default:
        return 'info';
    }
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Unknown time';
    try {
      return new Date(timestamp).toLocaleString();
    } catch {
      return timestamp;
    }
  };

  // Loading skeleton for messages
  if (loading && !limit) {
    return (
      <Box>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
          Mesh Message Logs
        </Typography>
        <Paper sx={{ p: 2, mb: 3 }}>
          <Skeleton variant="rectangular" height={56} />
        </Paper>
        <Card>
          <CardContent>
            {[1, 2, 3, 4].map((i) => (
              <Box key={i} sx={{ mb: 2 }}>
                <Skeleton variant="text" width="30%" />
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="40%" />
              </Box>
            ))}
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box>
      {!limit && (
        <>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Mesh Message Logs
          </Typography>

          {/* Error Alert */}
          {error && (
            <Alert 
              severity="warning" 
              sx={{ mb: 2 }}
              action={
                <Button color="inherit" size="small" onClick={fetchMessages}>
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          )}

          {/* Filters */}
          <Paper sx={{ p: 2, mb: 3 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  placeholder="Search messages..."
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
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Message Type</InputLabel>
                  <Select
                    value={filterType}
                    label="Message Type"
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <MenuItem value="all">All Messages</MenuItem>
                    <MenuItem value="distress">Distress Signals</MenuItem>
                    <MenuItem value="emergency">Emergency</MenuItem>
                    <MenuItem value="regular">Regular Messages</MenuItem>
                    <MenuItem value="info">System Info</MenuItem>
                    <MenuItem value="warning">Warnings</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={2}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<RefreshIcon />}
                  onClick={fetchMessages}
                  disabled={loading}
                >
                  {loading ? 'Loading...' : 'Refresh'}
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </>
      )}

      {/* Messages List */}
      <Card>
        <CardContent>
          {limit && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Recent Messages</Typography>
              <Button size="small" onClick={() => navigate('/dashboard/messages')}>
                View All
              </Button>
            </Box>
          )}

          {loading && limit ? (
            <Box sx={{ p: 2 }}>
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="text" />
            </Box>
          ) : filteredMessages.length === 0 ? (
            <Alert severity="info">No messages found</Alert>
          ) : (
            <List>
              {filteredMessages.map((msg, index) => (
                <React.Fragment key={msg.id || index}>
                  <ListItem alignItems="flex-start">
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: `${getMessageColor(msg.type)}.light` }}>
                        {getMessageIcon(msg.type)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                          <Typography variant="subtitle2">
                            {msg.nodeId || msg.node_id || 'Unknown Node'}
                          </Typography>
                          <Chip
                            label={msg.type || 'regular'}
                            size="small"
                            color={getMessageColor(msg.type)}
                            sx={{ textTransform: 'capitalize' }}
                          />
                          {(msg.type === 'distress' || msg.type === 'emergency') && (
                            <Chip
                              label="URGENT"
                              size="small"
                              color="error"
                              icon={<EmergencyIcon />}
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        <>
                          <Typography variant="body2" color="text.primary">
                            {msg.content || msg.message || 'No content'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" display="block">
                            From: {msg.sender || msg.user?.name || 'Unknown'} • {formatTimestamp(msg.createdAt || msg.timestamp)}
                          </Typography>
                          {msg.location && (
                            <Typography variant="caption" color="text.secondary">
                              Location: {typeof msg.location === 'object' 
                                ? `${msg.location.lat?.toFixed(4)}, ${msg.location.lng?.toFixed(4)}`
                                : msg.location}
                            </Typography>
                          )}
                        </>
                      }
                    />
                  </ListItem>
                  {index < filteredMessages.length - 1 && <Divider variant="inset" />}
                </React.Fragment>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}