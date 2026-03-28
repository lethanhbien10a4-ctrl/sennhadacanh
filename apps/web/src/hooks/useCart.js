import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import { useAuth } from '@/contexts/AuthContext.jsx';

export const useCart = () => {
  const { currentUser } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCartItems = async () => {
    if (!currentUser) {
      setCartItems([]);
      return;
    }

    try {
      setLoading(true);
      const items = await pb.collection('cart_items').getFullList({
        filter: `userId = "${currentUser.id}"`,
        $autoCancel: false
      });

      // Fetch product details for each cart item
      const itemsWithProducts = await Promise.all(
        items.map(async (item) => {
          try {
            const product = await pb.collection('products').getOne(item.productId, {
              $autoCancel: false
            });
            return { ...item, product };
          } catch (error) {
            console.error('Error fetching product:', error);
            return { ...item, product: null };
          }
        })
      );

      setCartItems(itemsWithProducts.filter(item => item.product !== null));
    } catch (error) {
      console.error('Error fetching cart items:', error);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, [currentUser]);

  const addToCart = async (productId, quantity = 1) => {
    if (!currentUser) {
      throw new Error('Please log in to add items to cart');
    }

    try {
      // Check if item already exists in cart
      const existingItems = await pb.collection('cart_items').getFullList({
        filter: `userId = "${currentUser.id}" && productId = "${productId}"`,
        $autoCancel: false
      });

      if (existingItems.length > 0) {
        // Update quantity
        const existingItem = existingItems[0];
        await pb.collection('cart_items').update(existingItem.id, {
          quantity: existingItem.quantity + quantity
        }, { $autoCancel: false });
      } else {
        // Create new cart item
        await pb.collection('cart_items').create({
          userId: currentUser.id,
          productId,
          quantity
        }, { $autoCancel: false });
      }

      await fetchCartItems();
      return true;
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await pb.collection('cart_items').delete(cartItemId, { $autoCancel: false });
      await fetchCartItems();
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
    if (quantity < 1) {
      await removeFromCart(cartItemId);
      return;
    }

    try {
      await pb.collection('cart_items').update(cartItemId, {
        quantity
      }, { $autoCancel: false });
      await fetchCartItems();
    } catch (error) {
      console.error('Error updating quantity:', error);
      throw error;
    }
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.product?.price || 0) * item.quantity;
    }, 0);
  };

  const clearCart = async () => {
    try {
      const deletePromises = cartItems.map(item => 
        pb.collection('cart_items').delete(item.id, { $autoCancel: false })
      );
      await Promise.all(deletePromises);
      setCartItems([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  };

  return {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    clearCart,
    refreshCart: fetchCartItems
  };
};