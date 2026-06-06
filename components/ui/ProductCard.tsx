import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { Star, Heart, ShoppingCart, MapPin } from "lucide-react";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    category: string;
    price: number;
    originalPrice: number;
    unit: string;
    rating: number;
    reviews: number;
    image: string;
    supplier: string;
    city: string;
    inStock: boolean;
    discount: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.discount > 0;

  return (
    <Link href={`/marketplace/product?id=${product.id}`}>
      <div className="card-product group">
        {/* Image Container */}
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Discount Badge */}
          {hasDiscount && (
            <div className="absolute top-3 right-3 bg-[#EF4444] text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg">
              خصم {product.discount}%
            </div>
          )}

          {/* Favorite Button */}
          <button
            className="absolute top-3 left-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white hover:scale-110 transition-all shadow-sm"
            onClick={(e) => e.preventDefault()}
          >
            <Heart size={16} className="text-gray-400 hover:text-red-500" />
          </button>

          {/* Stock Badge */}
          {product.inStock ? (
            <div className="absolute bottom-3 right-3 badge badge-green text-xs">
              متوفر
            </div>
          ) : (
            <div className="absolute bottom-3 right-3 badge badge-red text-xs">
              غير متوفر
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4 space-y-3">
          <div>
            <span className="text-xs font-medium text-[#2FBF3A] bg-green-50 px-2 py-1 rounded-md">
              {product.category}
            </span>
          </div>
          <h3 className="font-bold text-gray-800 text-base group-hover:text-[#2FBF3A] transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Supplier & Location */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{product.supplier}</span>
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {product.city}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-700">
              {product.rating}
            </span>
            <span className="text-xs text-gray-400">
              ({product.reviews} تقييم)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-50">
            <div>
              <span className="text-lg font-bold text-[#2FBF3A]">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs text-gray-400 mr-1">
                / {product.unit}
              </span>
              {hasDiscount && (
                <div className="text-xs text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </div>
              )}
            </div>
            <button
              className="w-10 h-10 bg-[#2FBF3A] text-white rounded-xl flex items-center justify-center hover:bg-[#159A2B] transition-all hover:scale-105 shadow-sm"
              onClick={(e) => e.preventDefault()}
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
