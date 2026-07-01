'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type ToastVariant = 'success' | 'error'

type ToastState = {
  message: string
  variant: ToastVariant
} | null

let toastHandler: ((toast: ToastState) => void) | null = null

export function showToast(message: string, variant: ToastVariant = 'success') {
  toastHandler?.({ message, variant })
}

export function ToastProvider() {
  const [toast, setToast] = useState<ToastState>(null)

  useEffect(() => {
    toastHandler = setToast
    return () => {
      toastHandler = null
    }
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  if (!toast) return null

  return (
    <div
      role="status"
      className={cn(
        'fixed bottom-6 right-6 z-[100] flex items-center gap-3 rounded-xl px-4 py-3 shadow-xl',
        'animate-in slide-in-from-bottom-4 fade-in duration-300',
        toast.variant === 'success'
          ? 'glass-strong border-primary/20 text-foreground'
          : 'glass-strong border-destructive/20 text-foreground',
      )}
    >
      {toast.variant === 'success' ? (
        <CheckCircle2 className="size-5 shrink-0 text-primary" />
      ) : (
        <AlertCircle className="size-5 shrink-0 text-destructive" />
      )}
      <p className="text-sm font-medium">{toast.message}</p>
      <button
        type="button"
        onClick={() => setToast(null)}
        className="ml-2 flex size-6 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
        aria-label="Chiudi notifica"
      >
        <X className="size-4" />
      </button>
    </div>
  )
}
