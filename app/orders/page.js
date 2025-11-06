'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Button,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import DeleteIcon from '@mui/icons-material/Delete';
import { motion } from 'framer-motion';
import api from '../lib/api';
import OrderDetailsModal from '../components/OrderDetailsModal';

const MotionBox = motion(Box);

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    title: '',
    message: '',
    action: null,
    orderId: null,
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/orders');
      setOrders(response.data);
    } catch (err) {
      setError('Failed to fetch orders. Make sure the backend is running at http://localhost:5001');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (orderId) => {
    setSelectedOrderId(orderId);
    setModalOpen(true);
  };

  const handleApprove = (orderId) => {
    setConfirmDialog({
      open: true,
      title: 'Approve Order',
      message: 'Are you sure you want to approve this order?',
      action: async () => {
        try {
          await api.put(`/orders/${orderId}/status`, { status: 'P' });
          await fetchOrders();
          setConfirmDialog({ ...confirmDialog, open: false });
        } catch (err) {
          console.error('Failed to approve order:', err);
          alert('Failed to approve order');
        }
      },
      orderId,
    });
  };

  const handleReject = (orderId) => {
    setConfirmDialog({
      open: true,
      title: 'Reject Order',
      message: 'Are you sure you want to reject this order?',
      action: async () => {
        try {
          await api.put(`/orders/${orderId}/status`, { status: 'R' });
          await fetchOrders();
          setConfirmDialog({ ...confirmDialog, open: false });
        } catch (err) {
          console.error('Failed to reject order:', err);
          alert('Failed to reject order');
        }
      },
      orderId,
    });
  };

  const handleDelete = (orderId) => {
    setConfirmDialog({
      open: true,
      title: 'Delete Order',
      message: 'Are you sure you want to delete this order? This action cannot be undone.',
      action: async () => {
        try {
          await api.delete(`/orders/${orderId}`);
          await fetchOrders();
          setConfirmDialog({ ...confirmDialog, open: false });
        } catch (err) {
          console.error('Failed to delete order:', err);
          alert('Failed to delete order');
        }
      },
      orderId,
    });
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
    <MotionBox
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 1,
            background: 'linear-gradient(135deg, #9d4edd 0%, #00f5ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Orders Management
        </Typography>
        <Typography variant="body2" color="text.secondary">
          View and manage all sales orders
        </Typography>
      </Box>

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 3 }}
          action={
            <Button color="inherit" size="small" onClick={fetchOrders}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: '#e0e0e0', fontWeight: 600 }}>
                Order ID
              </TableCell>
              <TableCell sx={{ color: '#e0e0e0', fontWeight: 600 }}>
                Customer Code
              </TableCell>
              <TableCell sx={{ color: '#e0e0e0', fontWeight: 600 }}>
                User ID
              </TableCell>
              <TableCell sx={{ color: '#e0e0e0', fontWeight: 600 }}>
                Created Date
              </TableCell>
              <TableCell sx={{ color: '#e0e0e0', fontWeight: 600 }}>
                Status
              </TableCell>
              <TableCell
                align="center"
                sx={{ color: '#e0e0e0', fontWeight: 600 }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <CircularProgress sx={{ color: '#9d4edd' }} />
                </TableCell>
              </TableRow>
            ) : orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8, color: '#b0b0b0' }}>
                  No orders found
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow
                  key={order.id}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(157, 78, 221, 0.1)',
                    },
                  }}
                >
                  <TableCell sx={{ color: '#e0e0e0' }}>{order.id}</TableCell>
                  <TableCell sx={{ color: '#e0e0e0' }}>
                    {order.customer_code || 'N/A'}
                  </TableCell>
                  <TableCell sx={{ color: '#e0e0e0' }}>
                    {order.user_id || 'N/A'}
                  </TableCell>
                  <TableCell sx={{ color: '#e0e0e0' }}>
                    {formatDate(order.e_date)}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={getStatusLabel(order.status)}
                      color={getStatusColor(order.status)}
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                      <IconButton
                        size="small"
                        onClick={() => handleViewDetails(order.id)}
                        sx={{
                          color: '#00f5ff',
                          '&:hover': {
                            backgroundColor: 'rgba(0, 245, 255, 0.1)',
                          },
                        }}
                        title="View Details"
                      >
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleApprove(order.id)}
                        disabled={order.status === 'P'}
                        sx={{
                          color: '#06ffa5',
                          '&:hover': {
                            backgroundColor: 'rgba(6, 255, 165, 0.1)',
                          },
                          '&.Mui-disabled': {
                            color: '#666',
                          },
                        }}
                        title="Approve"
                      >
                        <CheckCircleIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleReject(order.id)}
                        disabled={order.status === 'R'}
                        sx={{
                          color: '#ff006e',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 0, 110, 0.1)',
                          },
                          '&.Mui-disabled': {
                            color: '#666',
                          },
                        }}
                        title="Reject"
                      >
                        <CancelIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDelete(order.id)}
                        sx={{
                          color: '#ff006e',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 0, 110, 0.1)',
                          },
                        }}
                        title="Delete"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <OrderDetailsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        orderId={selectedOrderId}
      />

      <Dialog
        open={confirmDialog.open}
        onClose={() => setConfirmDialog({ ...confirmDialog, open: false })}
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%)',
            border: '1px solid rgba(157, 78, 221, 0.3)',
          },
        }}
      >
        <DialogTitle sx={{ color: '#e0e0e0', fontWeight: 600 }}>
          {confirmDialog.title}
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#b0b0b0' }}>
            {confirmDialog.message}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setConfirmDialog({ ...confirmDialog, open: false })}
            sx={{
              color: '#b0b0b0',
              '&:hover': {
                backgroundColor: 'rgba(157, 78, 221, 0.1)',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (confirmDialog.action) {
                confirmDialog.action();
              }
            }}
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #9d4edd 0%, #7b2cbf 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #c77dff 0%, #9d4edd 100%)',
              },
            }}
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </MotionBox>
  );
}


