'use client'

import { motion, useReducedMotion, type Variants } from 'motion/react'
import { cn } from '@/lib/utils'
import { duration, ease, fadeUpVariants, stagger as staggerDelay } from '@/lib/animations'

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  variants?: Variants
  once?: boolean
  as?: 'div' | 'section' | 'article' | 'li' | 'span' | 'figure'
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration: animDuration = duration.default,
  variants = fadeUpVariants,
  once = true,
  as = 'div',
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion()
  const Component = motion.create(as)

  if (shouldReduceMotion) {
    const Static = as
    return <Static className={className}>{children}</Static>
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '0px 0px -8% 0px', amount: 0.15 }}
      variants={variants}
      transition={{ duration: animDuration, delay, ease: ease.out }}
    >
      {children}
    </Component>
  )
}

type RevealStaggerProps = {
  children: React.ReactNode
  className?: string
  stagger?: number
  once?: boolean
}

export function RevealStagger({
  children,
  className,
  stagger = staggerDelay.default,
  once = true,
}: RevealStaggerProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '0px 0px -8% 0px', amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({
  children,
  className,
  variants = fadeUpVariants,
}: {
  children: React.ReactNode
  className?: string
  variants?: Variants
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      variants={variants}
      transition={{ duration: duration.default, ease: ease.out }}
    >
      {children}
    </motion.div>
  )
}
