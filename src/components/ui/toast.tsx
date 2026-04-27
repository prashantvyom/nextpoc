"use client"

import * as React from "react"
import { Toast as ToastPrimitive } from "radix-ui"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

export type ToastVariant = "default" | "destructive"

export type ToastMessage = {
  id: string
  title: string
  description?: string
  variant?: ToastVariant
}

type ToastContextValue = {
  toasts: ToastMessage[]
  toast: (message: Omit<ToastMessage, "id">) => void
  dismiss: (id: string) => void
}

const ToastContext = React.createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastMessage[]>([])

  const toast = React.useCallback((message: Omit<ToastMessage, "id">) => {
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : String(Date.now())
    setToasts((prev) => [...prev, { ...message, id }])
  }, [])

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const value = React.useMemo(
    () => ({ toasts, toast, dismiss }),
    [toasts, toast, dismiss]
  )

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider duration={6000} label="Notifications" swipeDirection="right">
        {children}
        {toasts.map((t) => (
          <ToastPrimitive.Root
            key={t.id}
            open
            onOpenChange={(open) => {
              if (!open) dismiss(t.id)
            }}
            className={cn(
              "group pointer-events-auto relative flex w-full max-w-[min(100vw-2rem,24rem)] items-start gap-3 overflow-hidden rounded-lg border p-4 pr-10 shadow-lg transition-all",
              "border-border bg-card text-card-foreground data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none",
              t.variant === "destructive" &&
                "border-destructive/40 bg-destructive text-destructive-foreground"
            )}
          >
            <div className="grid flex-1 gap-1">
              <ToastPrimitive.Title className="text-sm font-semibold leading-tight">
                {t.title}
              </ToastPrimitive.Title>
              {t.description ? (
                <ToastPrimitive.Description className="text-sm leading-snug opacity-95">
                  {t.description}
                </ToastPrimitive.Description>
              ) : null}
            </div>
            <ToastPrimitive.Close
              type="button"
              className={cn(
                "absolute right-2 top-2 inline-flex size-9 min-h-9 min-w-9 items-center justify-center rounded-md outline-none",
                "opacity-80 hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring",
                t.variant === "destructive"
                  ? "text-destructive-foreground hover:bg-white/15"
                  : "text-foreground hover:bg-muted"
              )}
              aria-label="Dismiss notification"
            >
              <X className="size-4 shrink-0" aria-hidden />
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        ))}
        <ToastPrimitive.Viewport className="fixed bottom-0 right-0 z-[100] flex max-h-screen w-full max-w-[100vw] flex-col-reverse gap-2 p-4 sm:bottom-4 sm:right-4 sm:top-auto sm:flex-col md:max-w-[420px]" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider")
  }
  return ctx
}
