import React, { useState, useMemo } from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  TableContainer,
  TablePagination,
  TableSortLabel,
  Paper,
  Chip,
  IconButton,
  Tooltip,
  Typography,
  Box,
  LinearProgress,
  Avatar,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Alert,
  Badge
} from "@mui/material";
import {
  Search as SearchIcon,
  BatteryChargingFull as BatteryIcon,
  BatteryAlert as BatteryAlertIcon,
  CheckCircle as OnlineIcon,
  Cancel as OfflineIcon,
  Warning as WarningIcon,
  Emergency as EmergencyIcon,
  MoreVert as MoreIcon,
  LocationOn as LocationIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";

const STATUS_CONFIG = {
  online: { color: "success", icon: <OnlineIcon />, label: "Online" },
  offline: { color: "error", icon: <OfflineIcon />, label: "Offline" },
  maintenance: { color: "warning", icon: <WarningIcon />, label: "Maintenance" },
  emergency: { color: "error", icon: <EmergencyIcon />, label: "EMERGENCY" },
};

const BatteryLevel = ({ level }) => {
  const getColor = () => {
    if (level >= 80) return "success";
    if (level >= 50) return "info";
    if (level >= 20) return "warning";
    return "error";
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      {level < 20 ? <BatteryAlertIcon color="error" /> : <BatteryIcon color={getColor()} />}
      <Typography variant="body2">{level}%</Typography>
      <LinearProgress
        variant="determinate"
        value={level}
        color={getColor()}
        sx={{ width: 60, height: 8, borderRadius: 4 }}
      />
    </Box>
  );
};

export default function NodeTable({ nodes = [], onNodeClick, loading = false, showEmergencyStatus = true }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState("node_id");
  const [order, setOrder] = useState("asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Process nodes to extract lat/lng from location object
  const processedNodes = nodes.map(node => ({
    ...node,
    lat: node.location?.lat || node.lat,
    lng: node.location?.lng || node.lng
  }));

  const handleSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const filteredNodes = useMemo(() => {
    return processedNodes
      .filter((node) => {
        const matchesSearch = searchTerm === "" || 
          (node.node_id && node.node_id.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesStatus = statusFilter === "all" || node.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const aVal = a[orderBy];
        const bVal = b[orderBy];
        
        if (orderBy === "battery") {
          return order === "asc" ? aVal - bVal : bVal - aVal;
        }
        
        if (typeof aVal === "string") {
          return order === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
        
        return order === "asc" ? aVal - bVal : bVal - aVal;
      });
  }, [processedNodes, searchTerm, statusFilter, orderBy, order]);

  const paginatedNodes = filteredNodes.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <TextField
          placeholder="Search by Node ID"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ flexGrow: 1, minWidth: 200 }}
        />
        
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Status</InputLabel>
          <Select value={statusFilter} label="Status" onChange={(e) => setStatusFilter(e.target.value)}>
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="online">Online</MenuItem>
            <MenuItem value="emergency">Emergency</MenuItem>
            <MenuItem value="offline">Offline</MenuItem>
            <MenuItem value="maintenance">Maintenance</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading && <LinearProgress sx={{ mb: 2 }} />}

      {filteredNodes.length === 0 && !loading && (
        <Alert severity="info">No nodes found</Alert>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel active={orderBy === 'node_id'} direction={order} onClick={() => handleSort('node_id')}>
                  Node ID
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel active={orderBy === 'status'} direction={order} onClick={() => handleSort('status')}>
                  Status
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel active={orderBy === 'battery'} direction={order} onClick={() => handleSort('battery')}>
                  Battery
                </TableSortLabel>
              </TableCell>
              <TableCell>Location</TableCell>
              {showEmergencyStatus && <TableCell>Distress</TableCell>}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedNodes.map((node) => (
              <TableRow 
                key={node.node_id || node.id} 
                hover 
                onClick={() => onNodeClick?.(node)} 
                sx={{ 
                  cursor: 'pointer',
                  backgroundColor: node.has_distress_signal ? '#ffebee' : 'inherit'
                }}
              >
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Badge
                      color="error"
                      variant="dot"
                      invisible={!node.has_distress_signal}
                    >
                      <Avatar sx={{ 
                        width: 32, 
                        height: 32, 
                        bgcolor: node.status === 'emergency' ? '#e74c3c' : 
                                `${STATUS_CONFIG[node.status]?.color}.light` 
                      }}>
                        {node.node_id?.charAt(0) || 'N'}
                      </Avatar>
                    </Badge>
                    {node.node_id}
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={STATUS_CONFIG[node.status]?.label || node.status}
                    color={STATUS_CONFIG[node.status]?.color}
                    size="small"
                    icon={STATUS_CONFIG[node.status]?.icon}
                  />
                </TableCell>
                <TableCell>
                  <BatteryLevel level={node.battery} />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <LocationIcon fontSize="small" color="action" />
                    {node.lat && node.lng ? (
                      <Typography variant="body2">
                        {node.lat.toFixed(4)}, {node.lng.toFixed(4)}
                      </Typography>
                    ) : (
                      <Typography variant="body2" color="text.secondary">No location</Typography>
                    )}
                  </Box>
                </TableCell>
                {showEmergencyStatus && (
                  <TableCell>
                    {node.has_distress_signal && (
                      <Chip 
                        label="ACTIVE" 
                        size="small" 
                        color="error"
                        icon={<EmergencyIcon />}
                      />
                    )}
                  </TableCell>
                )}
                <TableCell align="right">
                  <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                    <MoreIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredNodes.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Box>
  );
}