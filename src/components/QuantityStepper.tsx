import React from 'react';
import { Minus, Plus } from 'lucide-react';
import styles from './QuantityStepper.module.css';

interface QuantityStepperProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  disabled?: boolean;
}

const QuantityStepper: React.FC<QuantityStepperProps> = ({
  quantity,
  onChange,
  min = 0,
  disabled = false
}) => {
  const handleDecrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (disabled) return;
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (disabled) return;
    onChange(quantity + 1);
  };

  const isMinusDisabled = quantity <= min || disabled;

  return (
    <div className={styles.stepper}>
      
      <button
        onClick={handleDecrement}
        disabled={isMinusDisabled}
        className={`${styles.btn} ${
          isMinusDisabled ? styles.btnMinusDisabled : styles.btnMinusActive
        }`}
        type="button"
        aria-label="Decrease quantity"
      >
        <Minus size={10} strokeWidth={3} />
      </button>
      
      
      <span className={styles.value}>
        {quantity}
      </span>
      
      
      <button
        onClick={handleIncrement}
        disabled={disabled}
        className={`${styles.btn} ${
          disabled ? styles.btnPlusDisabled : styles.btnPlusActive
        }`}
        type="button"
        aria-label="Increase quantity"
      >
        <Plus size={10} strokeWidth={3} />
      </button>
    </div>
  );
};

export default QuantityStepper;
