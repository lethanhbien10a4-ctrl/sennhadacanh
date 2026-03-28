import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const useOrders = () => {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    if (!currentUser) {
      setOrders([]);
      return;
    }

    try {
      setLoading(true);
      const userOrders = await pb.collection('orders').getFullList({
        filter: `userId = "${currentUser.id}"`,
        sort: '-created',
        $autoCancel: false
      });
      setOrders(userOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [currentUser]);

  const createOrder = async (cartItems, total) => {
    if (!currentUser) {
      throw new Error('Please log in to place an order');
    }

    if (!cartItems || cartItems.length === 0) {
      throw new Error('Cart is empty');
    }

    try {
      // Prepare order items
      const orderItems = cartItems.map(item => ({
        productId: item.productId,
        productName: item.product?.name || 'Unknown Product',
        price: item.product?.price || 0,
        quantity: item.quantity,
        subtotal: (item.product?.price || 0) * item.quantity
      }));

      // Create order
      const order = await pb.collection('orders').create({
        userId: currentUser.id,
        items: orderItems,
        total,
        status: 'pending'
      }, { $autoCancel: false });

      await fetchOrders();
      return order;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  };

  return {
    orders,
    loading,
    createOrder,
    refreshOrders: fetchOrders
  };
};