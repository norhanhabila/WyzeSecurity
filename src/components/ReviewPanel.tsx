import React, { useState } from 'react';
import { useBundle, CartItem, Product } from '../context/BundleContext';
import productsData from '../data/products.json';
import QuantityStepper from './QuantityStepper';
import { ShieldCheck, CheckCircle2, Loader2 } from 'lucide-react';
import ProductSVG from '../assets/svg/ProductSVG';
import TotalBadgeSVG from '../assets/svg/TotalBadgeSVG';
import PlanShieldIcon from '../assets/svg/PlanShieldIcon';
import ShippingTruckIcon from '../assets/svg/ShippingTruckIcon';
import styles from './ReviewPanel.module.css';

interface DisplayCartItem extends CartItem {
  name: string;
  activePrice: number;
  comparePrice?: number;
  subtotal: number;
  compareSubtotal: number;
  required?: boolean;
}

const ReviewPanel: React.FC = () => {
  const { cart, updateQuantity, saveSystem, savedNotification } = useBundle();
  const [checkoutState, setCheckoutState] = useState<'idle' | 'loading' | 'success'>('idle');

  
  const categories = [
    { key: 'Cameras', display: 'CAMERAS' },
    { key: 'Sensors', display: 'SENSORS' },
    { key: 'accessories', display: 'ACCESSORIES' },
    { key: 'plan', display: 'PLAN' }
  ];

  
  const getProductDetails = (productId: string): Product | undefined => {
    return (productsData.products as Product[]).find((p) => p.id === productId);
  };

  
  const groupedItems = categories.map((cat) => {
    const items = cart
      .map((item) => {
        const product = getProductDetails(item.productId);
        if (!product || product.category !== cat.key) return null;

        const variant = product.variants?.find((v) => v.id === item.variantId);
        const name = variant ? `${product.name} (${variant.name})` : product.name;
        const activePrice = variant ? variant.price : product.price;
        const comparePrice = variant ? variant.comparePrice : product.comparePrice;

        return {
          ...item,
          name,
          activePrice,
          comparePrice,
          subtotal: activePrice * item.quantity,
          compareSubtotal: (comparePrice || activePrice) * item.quantity,
          required: product.required
        } as DisplayCartItem;
      })
      .filter((item): item is DisplayCartItem => item !== null);

    return {
      category: cat.display,
      items
    };
  });

  
  let activeTotal = 0;
  let compareTotal = 0;

  cart.forEach((item) => {
    const product = getProductDetails(item.productId);
    if (!product) return;

    const variant = product.variants?.find((v) => v.id === item.variantId);
    const price = variant ? variant.price : product.price;
    const comparePrice = variant ? variant.comparePrice : product.comparePrice;

    activeTotal += price * item.quantity;
    compareTotal += (comparePrice || price) * item.quantity;
  });

  const savings = compareTotal - activeTotal;
  const hasItems = cart.some((item) => item.quantity > 0);

  
  const financingRate = activeTotal > 0 ? (activeTotal * 0.102134).toFixed(2) : '0.00';

  const handleCheckout = () => {
    if (activeTotal <= 0) return;
    setCheckoutState('loading');
    setTimeout(() => {
      setCheckoutState('success');
    }, 1500);
  };

  return (
    <div className={styles.panel}>
      <div className={styles.head}>REVIEW</div>
      <div className={styles.content}>
        
        {savedNotification && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3-5 rounded-xl shadow-xl flex items-center gap-2 border border-slate-800 animate-slide-up">
            <CheckCircle2 size={18} className="text-emerald-400" />
            <span className="text-xs font-bold">Security system configuration saved!</span>
          </div>
        )}

        
        {checkoutState === 'success' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl border border-slate-100 animate-scale-up">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                <ShieldCheck size={36} />
              </div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-2">Order Confirmed!</h3>
              <p className="text-slate-500 text-xs leading-relaxed mb-6">
                Your security bundle has been processed. Our installation engineers will contact you shortly.
              </p>
              <button
                onClick={() => setCheckoutState('idle')}
                className="w-full bg-slate-900 text-white font-bold text-sm py-3 rounded-xl hover:bg-slate-800 active:scale-95 transition"
                type="button"
              >
                Back to Builder
              </button>
            </div>
          </div>
        )}

        <div>
          <h2 className={styles.title}>
            Your security system
          </h2>
          <p className={styles.subtitle}>
            Review your personalized protection system designed to keep what matters most safe.
          </p>
          
          <div className={styles.scrollArea}>
            {groupedItems.map((group) => {
              if (group.items.length === 0) return null;

              return (
                <div key={group.category} >
                  <div className={styles.headerDivider} />

                  <h4 className={styles.categoryHeader}>
                    {group.category}
                  </h4>

                  <div>
                    {group.items.map((item) => (
                      <div key={`${item.productId}-${item.variantId}`} className={styles.itemRow}>

                        
                        <div className={styles.itemNameContainer}>
                          {group.category !== 'PLAN' ? (
                            <div className={styles.thumbnailWrapper}>
                              <ProductSVG id={item.productId} color={item.variantId} />
                            </div>
                          ) : (
                            <PlanShieldIcon />
                          )}
                          <span className={styles.itemName}>
                            {item.name}
                          </span>
                        </div>
                        <div className={styles.itemDetails}>
                          
                          {group.category !== 'PLAN' && (
                            <QuantityStepper
                              quantity={item.quantity}
                              onChange={(newQty) => updateQuantity(item.productId, item.variantId, newQty)}
                              min={item.required ? 1 : 0}
                            />
                          )}

                          
                          <div className={styles.priceContainer}>
                            {item.compareSubtotal > item.subtotal && (
                              <span className={styles.comparePrice}>
                                ${item.compareSubtotal.toFixed(2)}
                              </span>
                            )}
                            <span className={styles.itemPrice}>
                              {item.subtotal === 0 ? 'FREE' : `$${item.subtotal.toFixed(2)}`}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          
          <div className={styles.shippingRow}>
            <div className={styles.shippingLabel}>
              <ShippingTruckIcon />
              <span>Fast Shipping</span>
            </div>
            <div className={styles.shippingPrice}>
              <span className={styles.shippingCompare}>$5.99</span>
              <span className={styles.shippingFree}>FREE</span>
            </div>
          </div>
        </div>

        
        <div className={styles.footer}>
          <div className={styles.totalSummaryRow}>
            <div className={styles.totalSummaryLeft}>
              <TotalBadgeSVG />
              <div className={styles.totalSummaryRight}>
                <span className={styles.totalLabel}>
                  as low as ${financingRate}/mo
                </span>
                <div className={styles.priceWrapper}>
                  {compareTotal > activeTotal && (
                    <span className={styles.compareTotal}>
                      ${compareTotal.toFixed(2)}
                    </span>
                  )}
                  <span className={styles.activeTotal}>
                    ${activeTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          
          {savings > 0 && (
            <div className={styles.savingsAlert}>
              Congrats! You’re saving ${savings.toFixed(2)} on your security bundle!
            </div>
          )}

          
          <button
            onClick={handleCheckout}
            disabled={!hasItems || checkoutState === 'loading'}
            className={`${styles.checkoutBtn} ${!hasItems ? styles.checkoutBtnDisabled : ''}`}
            type="button"
          >
            {checkoutState === 'loading' && <Loader2 size={16} className="animate-spin" />}
            {checkoutState === 'loading' ? 'Processing...' : 'Checkout'}
          </button>

          
          <button
            onClick={saveSystem}
            className={styles.saveLink}
            type="button"
          >
            Save my system for later
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewPanel;
