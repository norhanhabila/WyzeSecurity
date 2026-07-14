import React, { useState } from 'react';
import { useBundle, Product } from '../context/BundleContext';
import VariantSelector from './VariantSelector';
import QuantityStepper from './QuantityStepper';
import ProductSVG from '../assets/svg/ProductSVG';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, updateQuantity } = useBundle();
  const hasVariants = product.variants && product.variants.length > 0;
  
  
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    hasVariants && product.variants ? product.variants[0].id : null
  );

  
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  
  const activeVariant = hasVariants && product.variants
    ? product.variants.find((v) => v.id === selectedVariantId)
    : null;

  const price = activeVariant ? activeVariant.price : product.price;
  const comparePrice = activeVariant ? activeVariant.comparePrice : product.comparePrice;

  
  const currentQuantity = cart.find(
    (item) => item.productId === product.id && item.variantId === selectedVariantId
  )?.quantity || 0;

  
  const totalQuantity = cart
    .filter((item) => item.productId === product.id)
    .reduce((sum, item) => sum + item.quantity, 0);

  
  const otherSelectedVariants = hasVariants
    ? cart.filter(
        (item) => item.productId === product.id && item.variantId !== selectedVariantId && item.quantity > 0
      )
    : [];

  const isSelected = totalQuantity > 0;

  const handleStepperChange = (newQty: number) => {
    updateQuantity(product.id, selectedVariantId, newQty);
  };

  const getSpecs = (id: string): string[] => {
    switch (id) {
      case 'wyze-cam-v4':
        return ['2.5K QHD Resolution', 'Color Night Vision Pro', 'IP65 Weatherproof', 'Built-in Spotlight', 'Smart AI Detection'];
      case 'wyze-cam-pan-v3':
        return ['1080p Full HD', '360° Horizontal / 180° Vertical range', 'Privacy Mode (tilt down)', 'IP65 Weatherproof', 'Motion Tracking'];
      case 'wyze-cam-floodlight-v2':
        return ['2K HD Video', '2800 Lumens LED lights', '160° Wide-angle View', 'Motion-activated Siren', 'PIR Motion Sensor'];
      case 'wyze-duo-cam-doorbell':
        return ['Head-to-Toe View', 'Porch camera for packages', 'Battery or Wired power', 'No subscription required for local use', 'Voice responses'];
      case 'wyze-battery-cam-pro':
        return ['2.5K HDR Resolution', 'Removable rechargeable battery', '150° Diagonal FOV', 'Dual-band Wi-Fi', 'Radar-powered detection'];
      case 'wyze-sense-motion-sensor':
        return ['30 ft Range', '120° FOV', 'Pet immunity up to 50 lbs', '1.5-year battery life', 'Mounts with adhesive'];
      case 'wyze-sense-entry-sensor':
        return ['Fits doors & windows', 'Magnetic triggering', 'Compact low-profile design', 'Instant phone alerts', 'Easy adhesive mount'];
      case 'wyze-microsd-card-256gb':
        return ['Class 10 / UHS-I U3 speeds', 'Optimized for 24/7 continuous recording', 'Weatherproof (water, shock, magnets)', 'Stores up to 24 days of HD video'];
      case 'wyze-sense-leak-sensor':
        return ['Senses water drips & pools', 'Audible alert & phone alert', 'Slim waterproof design', 'Long battery life', 'Wyze Hub required'];
      default:
        return [];
    }
  };

  return (
    <div
      className={`${styles.card} ${
        isSelected ? styles.selected : styles.unselected
      }`}
    >
      <div className={styles.row}>
        
        <div className={styles.imageWrapper}>
          
          {product.badge && (
            <span className={styles.badge}>
              {product.badge}
            </span>
          )}

          <div className={styles.imageContainer}>
            <ProductSVG id={product.id} color={selectedVariantId} />
          </div>
        </div>

        
        <div className={styles.detailsWrapper}>
          <div>
            
            <h3 className={styles.title}>
              {product.name}
            </h3>
            
            
            <p className={styles.description}>
              {product.description}{' '}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={styles.learnMoreBtn}
                type="button"
              >
                Learn {isExpanded ? 'Less' : 'More'}
              </button>
            </p>

            
            {isExpanded && (
              <div className={styles.specsTray}>
                {getSpecs(product.id).map((spec, idx) => (
                  <div key={idx} className={styles.specItem}>
                    <span className={styles.specBullet}>•</span>
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            )}

            
            {hasVariants && product.variants && (
              <div className={styles.variantsContainer}>
                <VariantSelector
                  variants={product.variants}
                  selectedVariantId={selectedVariantId}
                  onSelect={setSelectedVariantId}
                />
              </div>
            )}
          </div>

          
          <div className={styles.footer}>
            <div>
              <QuantityStepper
                quantity={currentQuantity}
                onChange={handleStepperChange}
                min={0}
              />
            </div>

            <div className={styles.priceContainer}>
              {comparePrice && comparePrice > price && (
                <span className={styles.comparePrice}>
                  ${comparePrice.toFixed(2)}
                </span>
              )}
              <span className={styles.activePrice}>
                ${price.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      
      {otherSelectedVariants.length > 0 && product.variants && (
        <div className={styles.subIndicator}>
          <span className={styles.alsoSelectedLabel}>Also selected:</span>
          {otherSelectedVariants.map((item, idx) => {
            const variantName = product.variants?.find((v) => v.id === item.variantId)?.name;
            return (
              <span key={item.variantId} className={styles.selectedVariantBadge}>
                {variantName} (x{item.quantity}){idx < otherSelectedVariants.length - 1 ? ',' : ''}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductCard;
