import React from 'react';
import { ProductVariant } from '../context/BundleContext';
import styles from './VariantSelector.module.css';


const COLOR_MAP: Record<string, string> = {
  'white': '#FFFFFF',
  'grey': '#8E8E93',
  'black': '#1C1C1E'
};

interface VariantSelectorProps {
  variants: ProductVariant[];
  selectedVariantId: string | null;
  onSelect: (variantId: string) => void;
}

const VariantSelector: React.FC<VariantSelectorProps> = ({
  variants,
  selectedVariantId,
  onSelect
}) => {
  if (!variants || variants.length === 0) return null;

  const currentVariant = variants.find((v) => v.id === selectedVariantId);

  return (
    <div className={styles.container}>
      <span className={styles.label}>
        Color: {currentVariant?.name || ''}
      </span>
      <div className={styles.list}>
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          const colorHex = COLOR_MAP[variant.id] || '#CCCCCC';
          const isWhite = variant.id === 'white';

          return (
            <button
              key={variant.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(variant.id);
              }}
              className={`${styles.chip} ${
                isSelected ? styles.chipSelected : styles.chipUnselected
              }`}
              type="button"
            >
              <span
                className={`${styles.colorIndicator} ${
                  isWhite ? styles.colorWhiteBorder : ''
                }`}
                style={{ backgroundColor: colorHex }}
              />
              <span>{variant.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default VariantSelector;
