import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Package, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useOrders } from '@/hooks/useOrders.js';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AccountPage = () => {
  const { currentUser } = useAuth();
  const { orders, loading } = useOrders();

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { label: 'Chờ xử lý', className: 'bg-yellow-100 text-yellow-800' },
      processing: { label: 'Đang xử lý', className: 'bg-blue-100 text-blue-800' },
      shipped: { label: 'Đang giao', className: 'bg-purple-100 text-purple-800' },
      delivered: { label: 'Đã giao', className: 'bg-green-100 text-green-800' },
      cancelled: { label: 'Đã hủy', className: 'bg-red-100 text-red-800' }
    };

    const statusInfo = statusMap[status] || statusMap.pending;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.className}`}>
        {statusInfo.label}
      </span>
    );
  };

  return (
    <>
      <Helmet>
        <title>Tài khoản - Sen nhà đá cành</title>
        <meta name="description" content="Quản lý tài khoản và đơn hàng của bạn" />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8" style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
                Tài khoản của tôi
              </h1>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* User Info */}
                <div className="lg:col-span-1">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <User className="w-5 h-5" />
                        Thông tin cá nhân
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Tên</p>
                        <p className="font-medium text-card-foreground">
                          {currentUser?.name || 'Chưa cập nhật'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Email</p>
                        <p className="font-medium text-card-foreground">{currentUser?.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Ngày tham gia</p>
                        <p className="font-medium text-card-foreground">
                          {new Date(currentUser?.created).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Order History */}
                <div className="lg:col-span-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Package className="w-5 h-5" />
                        Lịch sử đơn hàng
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {loading ? (
                        <div className="text-center py-8">
                          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                          <p className="text-muted-foreground">Đang tải...</p>
                        </div>
                      ) : orders.length === 0 ? (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                            <Package className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <h3 className="text-lg font-semibold text-card-foreground mb-2">
                            Chưa có đơn hàng
                          </h3>
                          <p className="text-muted-foreground">
                            Bạn chưa có đơn hàng nào
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {orders.map((order) => (
                            <div
                              key={order.id}
                              className="border border-border rounded-xl p-4 hover:shadow-md transition-shadow duration-200"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                                <div>
                                  <p className="font-semibold text-card-foreground">
                                    Đơn hàng #{order.id.slice(0, 8)}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {new Date(order.created).toLocaleDateString('vi-VN', {
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric'
                                    })}
                                  </p>
                                </div>
                                {getStatusBadge(order.status)}
                              </div>
                              <div className="space-y-2">
                                {order.items?.map((item, index) => (
                                  <div
                                    key={index}
                                    className="flex justify-between text-sm"
                                  >
                                    <span className="text-muted-foreground">
                                      {item.productName} x {item.quantity}
                                    </span>
                                    <span className="font-medium text-card-foreground">
                                      {item.subtotal.toLocaleString('vi-VN')}₫
                                    </span>
                                  </div>
                                ))}
                                <div className="flex justify-between pt-2 border-t border-border">
                                  <span className="font-semibold text-card-foreground">Tổng cộng</span>
                                  <span className="font-bold text-primary">
                                    {order.total.toLocaleString('vi-VN')}₫
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AccountPage;