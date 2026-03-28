import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';
import { Button } from '@/components/ui/button';

const CartItemRow = ({ item, onUpdateQuantity, onRemove }) => {
  const imageUrl = item.product?.image
    ? pb.files.getUrl(item.product, item.product.image)
    : 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=200';

  const subtotal = (item.product?.price || 0) * item.quantity;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-border">
      {/* Product Image */}
      <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={item.product?.name || 'Product'}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground line-clamp-1">
          {item.product?.name || 'Unknown Product'}
        </h3>
        <p className="text-sm text-muted-foreground">
          {(item.product?.price || 0).toLocaleString('vi-VN')}₫
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
        >
          <Minus className="w-4 h-4" />
        </Button>
        <span className="w-12 text-center font-medium">{item.quantity}</span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Subtotal */}
      <div className="w-24 text-right">
        <p className="font-semibold text-foreground">
          {subtotal.toLocaleString('vi-VN')}₫
        </p>
      </div>

      {/* Remove Button */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
        onClick={() => onRemove(item.id)}
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default CartItemRow;