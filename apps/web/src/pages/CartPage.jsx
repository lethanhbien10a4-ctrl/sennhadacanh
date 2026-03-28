import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/hooks/useCart.js';
import { useOrders } from '@/hooks/useOrders.js';
import { useAuth } from '@/contexts/AuthContext.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import CartItemRow from '@/components/CartItemRow.jsx';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const CartPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cartItems, loading, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const [placingOrder, setPlacingOrder] = React.useState(false);

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      toast.error('Giỏ hàng trống');
      return;
    }

    try {
      setPlacingOrder(true);
      const total = getCartTotal();
      await createOrder(cartItems, total);
      await clearCart();
      toast.success('Đặt hàng thành công');
      navigate('/account');
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('Không thể đặt hàng');
    } finally {
      setPlacingOrder(false);
    }
  };

  const total = getCartTotal();

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Đang tải giỏ hàng...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Giỏ hàng - Sen nhà đá cành</title>
        <meta name="description" content="Xem và quản lý giỏ hàng của bạn" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Giỏ hàng
              </h1>

              {cartItems.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <h2 className="text-2xl font-semibold text-foreground mb-2">
                    Giỏ hàng trống
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm
                  </p>
                  <Link to="/shop">
                    <Button className="gap-2 transition-all duration-200 active:scale-[0.98]">
                      Tiếp tục mua sắm
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Cart Items */}
                  <div className="lg:col-span-2">
                    <div className="bg-card rounded-2xl p-6 shadow-sm">
                      <h2 className="text-xl font-semibold text-card-foreground mb-4">
                        Sản phẩm ({cartItems.length})
                      </h2>
                      <div className="divide-y divide-border">
                        {cartItems.map((item) => (
                          <CartItemRow
                            key={item.id}
                            item={item}
                            onUpdateQuantity={updateQuantity}
                            onRemove={removeFromCart}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="lg:col-span-1">
                    <div className="bg-card rounded-2xl p-6 shadow-sm sticky top-20">
                      <h2 className="text-xl font-semibold text-card-foreground mb-4">
                        Tổng đơn hàng
                      </h2>
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-muted-foreground">
                          <span>Tạm tính</span>
                          <span>{total.toLocaleString('vi-VN')}₫</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Phí vận chuyển</span>
                          <span>Miễn phí</span>
                        </div>
                        <div className="border-t border-border pt-3">
                          <div className="flex justify-between text-lg font-bold text-card-foreground">
                            <span>Tổng cộng</span>
                            <span className="text-primary">{total.toLocaleString('vi-VN')}₫</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        className="w-full gap-2 transition-all duration-200 active:scale-[0.98]"
                        size="lg"
                        onClick={handlePlaceOrder}
                        disabled={placingOrder}
                      >
                        {placingOrder ? (
                          <>
                            <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                            Đang xử lý...
                          </>
                        ) : (
                          <>
                            Đặt hàng
                            <ArrowRight className="w-5 h-5" />
                          </>
                        )}
                      </Button>
                      <Link to="/shop">
                        <Button variant="ghost" className="w-full mt-3">
                          Tiếp tục mua sắm
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CartPage;