'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  mode?: 'drop' | 'drop+wave';
}

export function AnimatedText({ text, className, mode = 'drop+wave' }: AnimatedTextProps) {
  const reduced = useReducedMotion();
  const [waving, setWaving] = useState(false);

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');
  // Quanto tempo o drop demora no total (última letra + spring)
  const totalLetters = text.replace(/\s/g, '').length;
  const dropDuration = totalLetters * 0.035 + 0.8;

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split('').map((char, ci) => {
            const globalIndex = wi * 10 + ci;
            const delay = globalIndex * 0.035;

            return (
              <motion.span
                key={ci}
                className="inline-block"
                aria-hidden
                initial={{ y: -120, opacity: 0, rotate: -12 }}
                animate={
                  waving
                    ? {
                        // Wave: oscila suave
                        y: [0, -6, 0, 6, 0],
                        rotate: [0, -3, 0, 3, 0],
                      }
                    : {
                        // Drop: cai e aterrissa
                        y: 0,
                        opacity: 1,
                        rotate: 0,
                      }
                }
                transition={
                  waving
                    ? {
                        duration: 2.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: delay * 0.3, // pequeno offset pra parecer onda
                      }
                    : {
                        delay,
                        type: 'spring',
                        stiffness: 180,
                        damping: 14,
                      }
                }
                // Quando o drop da ÚLTIMA letra termina, ativa o wave
                onAnimationComplete={() => {
                  if (mode === 'drop+wave' && !waving) {
                    // Só a última letra dispara a troca, com um pequeno atraso
                    if (globalIndex === totalLetters - 1) {
                      setTimeout(() => setWaving(true), 300);
                    }
                  }
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}