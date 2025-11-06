'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Grid,
  Chip,
  CircularProgress,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../lib/api';

const MotionDialog = motion(Dialog);

export default function OrderDetailsModal({ open, onClose, orderId }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open && orderId) {
      fetchOrderDetails();
    }
  }, [open, orderId]);

  const fetchOrderDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/orders/${orderId}`);
      setOrder(response.data);
    } catch (err) {
      setError('Failed to fetch order details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'P':
        return 'success';
      case 'R':
        return 'error';
      case 'D':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'P':
        return 'Processed';
      case 'R':
        return 'Rejected';
      case 'D':
        return 'Delivered';
      default:
        return status;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <MotionDialog
          open={open}
          onClose={onClose}
          maxWidth="lg"
          fullWidth
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          PaperProps={{
            sx: {
              background: 'linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%)',
              border: '1px solid rgba(157, 78, 221, 0.3)',
              boxShadow: '0 8px 32px rgba(157, 78, 221, 0.4)',
            },
          }}
        >
          <DialogTitle
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(157, 78, 221, 0.3)',
              pb: 2,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #9d4edd 0%, #00f5ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Order Details
            </Typography>
            <IconButton
              onClick={onClose}
              sx={{
                color: '#e0e0e0',
                '&:hover': {
                  color: '#9d4edd',
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ mt: 3 }}>
            {loading ? (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: 200,
                }}
              >
                <CircularProgress sx={{ color: '#9d4edd' }} />
              </Box>
            ) : error ? (
              <Typography color="error" sx={{ textAlign: 'center', py: 4 }}>
                {error}
              </Typography>
            ) : order && order.header ? (
              <>
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      GTN No
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#e0e0e0', mb: 2 }}>
                      {order.header.gtn_no || 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      Customer Code
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#e0e0e0', mb: 2 }}>
                      {order.header.customer_code || 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      User
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#e0e0e0', mb: 2 }}>
                      {order.header.user_id || 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      Date
                    </Typography>
                    <Typography variant="h6" sx={{ color: '#e0e0e0', mb: 2 }}>
                      {formatDate(order.header.e_date)}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      Status
                    </Typography>
                    <Chip
                      label={getStatusLabel(order.header.status)}
                      color={getStatusColor(order.header.status)}
                      sx={{ mt: 1, fontWeight: 600 }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary">
                      Remarks
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#e0e0e0', mt: 1 }}>
                      {order.header.remarks || 'N/A'}
                    </Typography>
                  </Grid>
                </Grid>

                <Typography
                  variant="h6"
                  sx={{
                    mb: 2,
                    fontWeight: 600,
                    color: '#9d4edd',
                  }}
                >
                  Order Lines
                </Typography>

                <TableContainer
                  component={Paper}
                  sx={{
                    background: 'transparent',
                    boxShadow: 'none',
                  }}
                >
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ color: '#e0e0e0', fontWeight: 600 }}>
                          Item Code
                        </TableCell>
                        <TableCell sx={{ color: '#e0e0e0', fontWeight: 600 }}>
                          Item Name
                        </TableCell>
                        <TableCell sx={{ color: '#e0e0e0', fontWeight: 600 }}>
                          Policy
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{ color: '#e0e0e0', fontWeight: 600 }}
                        >
                          SO Qty
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{ color: '#e0e0e0', fontWeight: 600 }}
                        >
                          SO Rate
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{ color: '#e0e0e0', fontWeight: 600 }}
                        >
                          SO Val
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{ color: '#e0e0e0', fontWeight: 600 }}
                        >
                          Approved Qty
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{ color: '#e0e0e0', fontWeight: 600 }}
                        >
                          Approved Rate
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{ color: '#e0e0e0', fontWeight: 600 }}
                        >
                          Approved Val
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {order.lines && order.lines.length > 0 ? (
                        order.lines.map((line, index) => {
                          // Use the computed values from backend, or calculate if not available
                          const soVal = line.so_val 
                            ? parseFloat(line.so_val) 
                            : (parseFloat(line.so_qty) || 0) * (parseFloat(line.so_rate) || 0);
                          const approvedVal = line.approved_val 
                            ? parseFloat(line.approved_val) 
                            : (parseFloat(line.approved_qty) || 0) * (parseFloat(line.approved_rate) || 0);
                          return (
                            <TableRow
                              key={line.id || index}
                              sx={{
                                '&:hover': {
                                  backgroundColor: 'rgba(157, 78, 221, 0.1)',
                                },
                              }}
                            >
                              <TableCell sx={{ color: '#e0e0e0' }}>
                                {line.item_code || 'N/A'}
                              </TableCell>
                              <TableCell sx={{ color: '#e0e0e0' }}>
                                {line.item_name || 'N/A'}
                              </TableCell>
                              <TableCell sx={{ color: '#e0e0e0' }}>
                                {line.policy2 || 'N/A'}
                              </TableCell>
                              <TableCell align="right" sx={{ color: '#e0e0e0' }}>
                                {(parseFloat(line.so_qty) || 0).toFixed(2)}
                              </TableCell>
                              <TableCell align="right" sx={{ color: '#e0e0e0' }}>
                                {(parseFloat(line.so_rate) || 0).toFixed(2)}
                              </TableCell>
                              <TableCell align="right" sx={{ color: '#e0e0e0' }}>
                                {soVal.toFixed(2)}
                              </TableCell>
                              <TableCell align="right" sx={{ color: '#e0e0e0' }}>
                                {(parseFloat(line.approved_qty) || 0).toFixed(2)}
                              </TableCell>
                              <TableCell align="right" sx={{ color: '#e0e0e0' }}>
                                {(parseFloat(line.approved_rate) || 0).toFixed(2)}
                              </TableCell>
                              <TableCell align="right" sx={{ color: '#e0e0e0' }}>
                                {approvedVal.toFixed(2)}
                              </TableCell>
                            </TableRow>
                          );
                        })
                      ) : (
                        <TableRow>
                          <TableCell
                            colSpan={9}
                            align="center"
                            sx={{ color: '#b0b0b0', py: 4 }}
                          >
                            No order lines found
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            ) : null}
          </DialogContent>

          <DialogActions
            sx={{
              borderTop: '1px solid rgba(157, 78, 221, 0.3)',
              px: 3,
              py: 2,
            }}
          >
            <Button
              onClick={onClose}
              variant="outlined"
              sx={{
                borderColor: 'rgba(157, 78, 221, 0.5)',
                color: '#9d4edd',
                '&:hover': {
                  borderColor: '#9d4edd',
                  backgroundColor: 'rgba(157, 78, 221, 0.1)',
                },
              }}
            >
              Close
            </Button>
          </DialogActions>
        </MotionDialog>
      )}
    </AnimatePresence>
  );
}

