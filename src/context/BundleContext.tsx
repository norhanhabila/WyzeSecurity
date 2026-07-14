import React, { createContext, useState, useContext, ReactNode } from 'react';
import productsData from '../data/products.json';

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  comparePrice?: number;
  hex?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  comparePrice?: number;
  badge?: string;
  variants?: ProductVariant[];
  required?: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string | null;
  quantity: number;
}

export interface BundleContextType {
  cart: CartItem[];
  activeStep: number;
  setActiveStep: (step: number) => void;
  updateQuantity: (productId: string, variantId: string | null, quantity: number) => void;
  saveSystem: () => void;
  savedNotification: boolean;
  getSelectedCountForStep: (stepIndex: number) => number;
}

const BundleContext = createContext<BundleContextType | undefined>(undefined);


export const useBundle = (): BundleContextType => {
  const context = useContext(BundleContext);
  if (!context) {
    throw new Error('useBundle must be used within a BundleProvider');
  }
  return context;
};

interface BundleProviderProps {
  children: ReactNode;
}

export const BundleProvider: React.FC<BundleProviderProps> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('wyze_security_cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart) as CartItem[];
        const hasOtherItems = parsed.some((item) => item.productId !== 'wyze-sense-hub' && item.quantity > 0);
        if (hasOtherItems) {
          const hasHub = parsed.some((item) => item.productId === 'wyze-sense-hub');
          if (!hasHub) {
            return [...parsed, { productId: 'wyze-sense-hub', variantId: null, quantity: 1 }];
          }
          return parsed;
        }
        return [];
      } catch (e) {
        console.error('Failed to parse saved cart', e);
      }
    }
    return [];
  });
  const [activeStep, setActiveStep] = useState<number>(0);
  const [savedNotification, setSavedNotification] = useState<boolean>(false);


  const saveSystem = (): void => {
    localStorage.setItem('wyze_security_cart', JSON.stringify(cart));
    setSavedNotification(true);
    setTimeout(() => {
      setSavedNotification(false);
    }, 3000);
  };

  const updateQuantity = (productId: string, variantId: string | null, quantity: number): void => {
    setCart((prevCart) => {
      const product = productsData.products.find((p) => p.id === productId) as Product | undefined;
      if (!product) return prevCart;

      const isRequired = product.required;
      const isPlan = product.category === 'plan';
      const targetQty = isRequired ? Math.max(1, quantity) : Math.max(0, quantity);

      let nextCart: CartItem[];

      if (isPlan) {
        const otherPlanIds = productsData.products
          .filter((p) => p.category === 'plan' && p.id !== productId)
          .map((p) => p.id);

        const filteredCart = prevCart.filter((item) => !otherPlanIds.includes(item.productId));

        if (targetQty === 0) {
          nextCart = filteredCart.filter((item) => item.productId !== productId);
        } else {
          const existingIdx = filteredCart.findIndex((item) => item.productId === productId);
          if (existingIdx > -1) {
            const newCart = [...filteredCart];
            newCart[existingIdx] = { ...newCart[existingIdx], quantity: 1 };
            nextCart = newCart;
          } else {
            nextCart = [...filteredCart, { productId, variantId: null, quantity: 1 }];
          }
        }
      } else {
        const existingItemIndex = prevCart.findIndex(
          (item) => item.productId === productId && item.variantId === variantId
        );

        if (existingItemIndex > -1) {
          const newCart = [...prevCart];
          if (targetQty === 0) {
            newCart.splice(existingItemIndex, 1);
          } else {
            newCart[existingItemIndex] = {
              ...newCart[existingItemIndex],
              quantity: targetQty
            };
          }
          nextCart = newCart;
        } else {
          if (targetQty > 0) {
            nextCart = [...prevCart, { productId, variantId, quantity: targetQty }];
          } else {
            nextCart = prevCart;
          }
        }
      }

      const hasOtherItems = nextCart.some((item) => item.productId !== 'wyze-sense-hub' && item.quantity > 0);

      if (hasOtherItems) {
        const hubIdx = nextCart.findIndex((item) => item.productId === 'wyze-sense-hub');
        if (hubIdx === -1) {
          nextCart = [...nextCart, { productId: 'wyze-sense-hub', variantId: null, quantity: 1 }];
        } else {
          if (nextCart[hubIdx].quantity < 1) {
            const newCart = [...nextCart];
            newCart[hubIdx] = { ...newCart[hubIdx], quantity: 1 };
            nextCart = newCart;
          }
        }
      } else {
        nextCart = [];
      }

      return nextCart;
    });
  };

  const getSelectedCountForStep = (stepIndex: number): number => {
    const stepCategories = ["Cameras", "plan", "Sensors", "accessories"];
    const category = stepCategories[stepIndex];

    const categoryProductIds = productsData.products
      .filter((p) => p.category === category)
      .map((p) => p.id);

    const activeProducts = cart.filter(
      (item) => categoryProductIds.includes(item.productId) && item.quantity > 0
    );

    const uniqueProductIds = new Set(activeProducts.map((item) => item.productId));
    return uniqueProductIds.size;
  };

  return (
    <BundleContext.Provider
      value={{
        cart,
        activeStep,
        setActiveStep,
        updateQuantity,
        saveSystem,
        savedNotification,
        getSelectedCountForStep
      }}
    >
      {children}
    </BundleContext.Provider>
  );
};
