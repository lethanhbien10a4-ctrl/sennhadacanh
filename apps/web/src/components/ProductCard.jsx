import React from 'react';
import { Link } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';

const ProductCard = ({ product }) => {
  const imageUrl = product.image 
    ? pb.files.getUrl(product, product.image)
    : 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400';

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <CardContent className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-2xl font-bold text-primary">
          {product.price.toLocaleString('vi-VN')}₫
        </p>
        {product.stock > 0 ? (
          <p className="text-sm text-muted-foreground mt-1">
            Còn {product.stock} sản phẩm
          </p>
        ) : (
          <p className="text-sm text-destructive mt-1">Hết hàng</p>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link to={`/product/${product.id}`} className="w-full">
          <Button className="w-full transition-all duration-200 active:scale-[0.98]">
            Xem chi tiết
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;