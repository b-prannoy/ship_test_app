'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Anchor } from 'lucide-react';

const LOADING_STEPS = [
  'Initializing Engine',
  'Loading Assets',
  'Preparing Yard',
  'Connecting Systems',
  'Ready',
];

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate progressive loading
    const stepDuration = 500;
    const totalSteps = LOADING_STEPS.length;

    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= totalSteps - 1) {
          clearInterval(timer);
          // Fade out after completing
          setTimeout(() => setVisible(false), 600);
          return prev;
        }
        return prev + 1;
      });
    }, stepDuration);

    // Progress bar
    const progressTimer = setInterval(() => {
      setProgress((prev) => Math.min(prev + 2 + Math.random() * 3, 100));
    }, 50);

    return () => {
      clearInterval(timer);
      clearInterval(progressTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-background"
        >
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] via-transparent to-transparent" />

          <div className="relative flex flex-col items-center gap-8">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 20 }}
              className="flex items-center gap-3"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20">
                <Anchor size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-widest">PORTVIEW</h1>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] mt-0.5">
                  Terminal Operations
                </p>
              </div>
            </motion.div>

            {/* Progress bar */}
            <div className="w-64">
              <div className="h-0.5 w-full bg-border/30 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary/60 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>
              
              {/* Step text */}
              <div className="mt-3 flex justify-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentStep}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase"
                  >
                    {LOADING_STEPS[currentStep]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
