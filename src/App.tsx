import React from 'react';
import { BundleProvider, useBundle, Product } from './context/BundleContext';
import ProductCard from './components/ProductCard';
import PlanRadioCard from './components/PlanRadioCard';
import ReviewPanel from './components/ReviewPanel';
import productsData from './data/products.json';
import CamerasIcon from './assets/svg/CamerasIcon';
import PlanIcon from './assets/svg/PlanIcon';
import SensorsIcon from './assets/svg/SensorsIcon';
import ProtectionIcon from './assets/svg/ProtectionIcon';
import { Triangle } from 'lucide-react';
import styles from './App.module.css';

const STEP_ICONS = [CamerasIcon, PlanIcon, SensorsIcon, ProtectionIcon];

interface Step {
  title: string;
  subtitle: string;
  category: string;
  icon: React.FC<React.SVGProps<SVGSVGElement> & { size?: number; strokeWidth?: number }>;
  nextText: string;
}

const BundleBuilder: React.FC = () => {
  const { activeStep, setActiveStep, getSelectedCountForStep } = useBundle();

  const steps: Step[] = [
    {
      title: 'Choose your cameras',
      subtitle: 'STEP 1 OF 4',
      category: 'Cameras',
      icon: STEP_ICONS[0],
      nextText: 'Next: Choose your plan'
    },
    {
      title: 'Choose your plan',
      subtitle: 'STEP 2 OF 4',
      category: 'plan',
      icon: STEP_ICONS[1],
      nextText: 'Next: Choose your sensors'
    },
    {
      title: 'Choose your sensors',
      subtitle: 'STEP 3 OF 4',
      category: 'Sensors',
      icon: STEP_ICONS[2],
      nextText: 'Next: Add extra protection'
    },
    {
      title: 'Add extra protection',
      subtitle: 'STEP 4 OF 4',
      category: 'accessories',
      icon: STEP_ICONS[3],
      nextText: 'Next: Review your system'
    }
  ];

  const handleStepClick = (index: number) => {
    const isOpening = activeStep !== index;
    setActiveStep(isOpening ? index : -1);
    if (isOpening) {
      setTimeout(() => {
        const targetCard = document.getElementById(`step-card-${index}`);
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  const scrollToReview = () => {
    const reviewElement = document.getElementById('review-panel-section');
    if (reviewElement) {
      reviewElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.appContainer}>

      
      <header className={styles.header}>
        Let's Get Started!
      </header>

      
      <main className={styles.container}>
        <div className={styles.layoutWrapper}>

          
          <div className={styles.stepsSection}>
            
            <div className={styles.mainContent}>
              {steps.map((step, idx) => {
                const isOpen = activeStep === idx;
                const IconComponent = step.icon;
                const selectedCount = getSelectedCountForStep(idx);

                
                const stepProducts = (productsData.products as Product[]).filter(
                  (p) => p.category === step.category
                );

                return (
                  <div
                    key={step.title}
                    id={`step-card-${idx}`}
                    className={`${styles.stepCard} ${isOpen ? styles.stepCardActive : ''}`}
                  >
                    <div className={isOpen ? styles.stepActive : ''}
                    >
                      
                      <button
                        onClick={() => handleStepClick(idx)}
                        type="button"
                        className={styles.stepHeaderButton}
                        aria-expanded={isOpen}
                      >
                        <div className="flex flex-col w-full">
                          
                          <div className={styles.stepNumber} >
                            <span >
                              {step.subtitle}
                            </span>
                          </div>

                          
                          <div className={styles.headerDivider} />

                          
                          <div className="flex items-center justify-between w-full">
                            <div className={styles.headerLeft}>
                              <IconComponent
                                size={18}
                                strokeWidth={2.2}
                                className={styles.cameraIcon}
                              />
                              <h2 className={styles.stepTitle}>
                                {step.title}
                              </h2>
                            </div>

                            <div className={styles.stepHeaderRight}>
                              {selectedCount > 0 && (
                                <span className={styles.stepCountBadge}>
                                  {selectedCount} selected
                                </span>
                              )}
                              {isOpen ? (
                                <Triangle className={styles.chevron} size={10} />
                              ) : (
                                <Triangle className={`${styles.chevron} ${styles.chevronOpen}`} size={10} />
                              )}
                            </div>
                          </div>

                          
                          <div className={styles.headerDivider} />
                        </div>
                      </button>

                      
                      {isOpen && (
                        <div className={`${styles.stepBody} ${styles.stepBodyActive}`}>

                          
                          {step.category === 'plan' ? (
                            
                            <div className={styles.plansFlex}>
                              {stepProducts.map((plan) => (
                                <PlanRadioCard key={plan.id} plan={plan} />
                              ))}
                            </div>
                          ) : (
                            
                            <div className={styles.productGrid}>
                              {stepProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                              ))}
                            </div>
                          )}

                          
                          <div className={styles.stepActions}>
                            <button
                              onClick={() => {
                                if (idx < steps.length - 1) {
                                  const nextIdx = idx + 1;
                                  setActiveStep(nextIdx);
                                  setTimeout(() => {
                                    const nextCard = document.getElementById(`step-card-${nextIdx}`);
                                    if (nextCard) {
                                      nextCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }
                                  }, 100);
                                } else {
                                  scrollToReview();
                                }
                              }}
                              className={styles.nextBtn}
                              type="button"
                            >
                              {step.nextText}
                            </button>
                          </div>

                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          
          <div id="review-panel-section" className={styles.checkoutSection}>
            <ReviewPanel />
          </div>

        </div>
      </main>

    </div>
  );
};

export default function App() {
  return (
    <BundleProvider>
      <BundleBuilder />
    </BundleProvider>
  );
}
