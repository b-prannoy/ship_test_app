'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/utils/cn';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: number; isPositive: boolean };
  color?: string; // We'll keep color for the icon accent
  delay?: number;
  className?: string;
}

// A simple hook to animate numbers smoothly
function useAnimatedNumber(targetValue: number, delayMs: number) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;
    const duration = 1000; // 1 second

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Ease out cubic
      const ease = 1 - Math.pow(1 - percentage, 3);
      setValue(Math.round(targetValue * ease));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setValue(targetValue);
      }
    };

    const timeout = setTimeout(() => {
      animationFrame = requestAnimationFrame(animate);
    }, delayMs);

    return () => {
      clearTimeout(timeout);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [targetValue, delayMs]);

  return value;
}

export function StatCard({ title, value, icon: Icon, trend, color = '#3b82f6', delay = 0, className }: StatCardProps) {
  const isNumber = typeof value === 'number';
  const animatedNumber = useAnimatedNumber(isNumber ? (value as number) : 0, delay * 1000);
  const displayValue = isNumber ? animatedNumber : value;
  
  // Mouse tracking state
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    setMouseX(clientX - left);
    setMouseY(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
      onMouseMove={handleMouseMove}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/[0.04] bg-surface group transition-all duration-300 p-6 shadow-inner",
        className
      )}
    >
      {/* Mouse Tracking Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${color}15, transparent 40%)`,
        }}
      />
      
      {/* Top subtle highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.1] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="flex flex-col h-full justify-between gap-6 relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2.5 text-muted-foreground">
            <div className="p-1.5 rounded-md bg-white/[0.02] border border-white/[0.02]">
              <Icon size={14} strokeWidth={2.5} style={{ color }} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest">{title}</span>
          </div>
        </div>
        
        <div className="flex items-end justify-between">
          <div>
            <div className="text-4xl font-bold text-white tracking-tight flex items-baseline gap-1">
              {displayValue}
            </div>
            
            {/* Trend & Description */}
            <div className="flex items-center gap-2 mt-2">
              {trend ? (
                <div className={cn(
                  "flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-sm",
                  trend.isPositive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
                )}>
                  {trend.isPositive ? <TrendingUp size={10} strokeWidth={3} /> : <TrendingDown size={10} strokeWidth={3} />}
                  {Math.abs(trend.value)}%
                </div>
              ) : (
                <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                  Live Active
                </div>
              )}
            </div>
          </div>
          
          {/* Mini Sparkline Placeholder */}
          <div className="w-16 h-8 opacity-30 group-hover:opacity-100 transition-opacity flex items-end justify-between gap-[2px]">
             {[40, 70, 45, 90, 65, 85].map((h, i) => (
                <div 
                  key={i} 
                  className="w-full rounded-t-sm transition-all duration-500"
                  style={{ height: `${h}%`, backgroundColor: color, opacity: (i + 1) / 6 }}
                />
             ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
