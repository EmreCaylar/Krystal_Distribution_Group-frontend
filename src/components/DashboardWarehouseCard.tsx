import React from 'react';
import { Paper, Box, Typography, Chip } from '@mui/material';
import { Link } from 'react-router-dom';

interface WarehousesCardProps {
  warehouses: any[];
}

const DashboardWarehousesCard: React.FC<WarehousesCardProps> = ({ warehouses }) => {
  const totalWarehouses = warehouses.length;
  const totalCapacity = warehouses.reduce((sum, w) => sum + w.capacityInKT, 0);

  const uniqueSellers = Array.from(
    new Map(
      warehouses
        .map((w) => w.seller)
        .filter(Boolean)
        .map((s) => [s.sellerId, s])
    ).values()
  );

  return (
    <Paper sx={{ p: 3, display: 'flex',  mb: 2, justifyContent: 'space-between', '&:hover': { boxShadow: 6 } }}>
        <Link to="/floorplan" style={{ textDecoration: 'none', flex: 1, display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ width: 200, mr: 2 }} />

          <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
            <Typography variant="h6">Total Warehouses</Typography>
            <Typography variant="h4">{totalWarehouses}</Typography>
          </Box>

          <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
            <Typography variant="h6">Total Capacity</Typography>
            <Typography variant="h4">{totalCapacity} KT</Typography>
          </Box>

          <Box sx={{ textAlign: "center", flex: 1, cursor: "pointer" }}>
            <Typography variant="h6">Sellers</Typography>
            <Chip label={`Unique Sellers: ${uniqueSellers.length}`} color="primary" />
          </Box>
        </Link>
    </Paper>
  );
};

export default DashboardWarehousesCard;
