'use client'

import { motion, useReducedMotion } from 'motion/react'
import { ease, fadeUpVariants } from '@/lib/animations'

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

type HeroStaggerProps = {
  children: React.ReactNode
  className?: string
}

export function HeroStagger({ children, className }: HeroStaggerProps) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={container}
    >
      {children}
    </motion.div>
  )
}

export function HeroStaggerItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={fadeUpVariants}
      transition={{ duration: 0.55, ease: ease.out }}
    >
      {children}
    </motion.div>
  )
}
