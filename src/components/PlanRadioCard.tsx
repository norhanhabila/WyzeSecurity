import React from 'react';
import { useBundle, Product } from '../context/BundleContext';
import styles from './PlanRadioCard.module.css';

interface PlanRadioCardProps {
  plan: Product;
}

const PlanRadioCard: React.FC<PlanRadioCardProps> = ({ plan }) => {
  const { cart, updateQuantity } = useBundle();

  const isSelected = cart.some(
    (item) => item.productId === plan.id && item.quantity > 0
  );

  const handleSelect = () => {
    updateQuantity(plan.id, null, isSelected ? 0 : 1);
  };

  return (
    <div
      onClick={handleSelect}
      className={`${styles.card} ${
        isSelected ? styles.selected : styles.unselected
      }`}
    >
      <div className={styles.content}>
        
        <div
          className={`${styles.radioCircle} ${
            isSelected ? styles.radioCircleSelected : ''
          }`}
        >
          {isSelected && <div className={styles.radioDot} />}
        </div>

        <div className={styles.textDetails}>
          <h3 className={styles.title}>
            {plan.name}
          </h3>
          <p className={styles.description}>
            {plan.description}
          </p>
        </div>
      </div>

      
      <div className={styles.priceCol}>
        {plan.comparePrice && plan.comparePrice > plan.price && (
          <span className={styles.originalPrice}>
            ${plan.comparePrice.toFixed(2)}/mo
          </span>
        )}
        <span className={styles.price}>
          ${plan.price.toFixed(2)}
          <span className={styles.perMonth}>/mo</span>
        </span>
      </div>
    </div>
  );
};

export default PlanRadioCard;
