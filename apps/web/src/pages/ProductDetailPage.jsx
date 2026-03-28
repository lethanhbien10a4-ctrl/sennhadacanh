import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingCart } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';
import { useCart } from '@/hooks/useCart.js';
import { useAuth } from '@/contexts/AuthContext.jsx';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const productData = await pb.collection('products').getOne(id, {
          $autoCancel: false
        });
        setProduct(productData);
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Không tìm thấy sản phẩm');
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error('Vui lòng đăng nhập để thêm vào giỏ hàng');
      navigate('/login');
      return;
    }

    if (quantity > product.stock) {
      toast.error('Số lượng vượt quá tồn kho');
      return;
    }

    try {
      setAddingToCart(true);
      await addToCart(product.id, quantity);
      toast.success('Đã thêm vào giỏ hàng');
      setQuantity(1);
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Không thể thêm vào giỏ hàng');
    } finally {
      setAddingToCart(false);
    }
  };

  const imageUrl = product?.image
    ? pb.files.getUrl(product, product.image)
    : 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=800';

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Đang tải...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>{`${product.name} - Sen nhà đá cành`}</title>
        <meta name="description" content={product.description || `Mua ${product.name} với giá ${product.price.toLocaleString('vi-VN')}₫`} />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              {/* Product Image */}
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                  {product.name}
                </h1>

                <div className="mb-6">
                  <p className="text-4xl font-bold text-primary mb-2">
                    {product.price.toLocaleString('vi-VN')}₫
                  </p>
                  {product.stock > 0 ? (
                    <p className="text-sm text-muted-foreground">
                      Còn {product.stock} sản phẩm
                    </p>
                  ) : (
                    <p className="text-sm text-destructive font-medium">
                      Hết hàng
                    </p>
                  )}
                </div>

                {product.description && (
                  <div className="mb-8">
                    <h2 className="text-lg font-semibold text-foreground mb-2">
                      Mô tả sản phẩm
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                )}

                {product.stock > 0 && (
                  <>
                    {/* Quantity Selector */}
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Số lượng
                      </label>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          disabled={quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-16 text-center font-semibold text-lg">
                          {quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                          disabled={quantity >= product.stock}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <Button
                      size="lg"
                      className="w-full gap-2 transition-all duration-200 active:scale-[0.98]"
                      onClick={handleAddToCart}
                      disabled={addingToCart}
                    >
                      {addingToCart ? (
                        <>
                          <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                          Đang thêm...
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-5 h-5" />
                          Thêm vào giỏ hàng
                        </>
                      )}
                    </Button>
                  </>
                )}

                {product.stock === 0 && (
                  <Button size="lg" disabled className="w-full">
                    Hết hàng
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ProductDetailPage;