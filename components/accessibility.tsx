"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { 
  Keyboard, 
  Eye, 
  Volume2, 
  VolumeX, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw,
  Accessibility as AccessibilityIcon
} from "lucide-react"

interface AccessibilityProps {
  className?: string
}

export default function Accessibility({ className = "" }: AccessibilityProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [fontSize, setFontSize] = useState(16)
  const [highContrast, setHighContrast] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [showFocus, setShowFocus] = useState(false)

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Skip to main content
      if (e.key === 'Tab' && e.altKey) {
        e.preventDefault()
        const mainContent = document.querySelector('main')
        if (mainContent) {
          (mainContent as HTMLElement).focus()
        }
      }

      // Escape key to close accessibility panel
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Apply accessibility settings
  useEffect(() => {
    const root = document.documentElement
    
    // Font size
    root.style.fontSize = `${fontSize}px`
    
    // High contrast
    if (highContrast) {
      root.classList.add('high-contrast')
    } else {
      root.classList.remove('high-contrast')
    }
    
    // Reduced motion
    if (reducedMotion) {
      root.classList.add('reduced-motion')
    } else {
      root.classList.remove('reduced-motion')
    }
    
    // Show focus indicators
    if (showFocus) {
      root.classList.add('show-focus')
    } else {
      root.classList.remove('show-focus')
    }
  }, [fontSize, highContrast, reducedMotion, showFocus])

  const resetSettings = () => {
    setFontSize(16)
    setHighContrast(false)
    setReducedMotion(false)
    setShowFocus(false)
  }

  return (
    <>
      {/* Accessibility Toggle Button */}
      <motion.div
        className={`fixed bottom-6 right-6 z-50 ${className}`}
        initial={false}
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          variant="outline"
          className="size-12 border-rule bg-ink text-bone hover:bg-flap"
          aria-label="Accessibility settings"
          aria-expanded={isOpen}
        >
          <AccessibilityIcon className="h-6 w-6" />
        </Button>
      </motion.div>

      {/* Accessibility Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.15 } }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-24 right-6 z-50 w-[min(20rem,calc(100vw-3rem))] rounded-sm border border-rule bg-ink shadow-[0_16px_40px_-12px_rgb(0_0_0/0.6)]"
            role="dialog"
            aria-label="Accessibility settings"
          >
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-rule pb-3">
                <h3 className="text-lg font-semibold text-bone flex items-center">
                  <AccessibilityIcon className="h-5 w-5 mr-2 text-ash" />
                  Accessibility
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-ash hover:text-bone"
                  aria-label="Close accessibility settings"
                >
                  ×
                </Button>
              </div>

              {/* Font Size Control */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-bone flex items-center">
                  <ZoomIn className="h-4 w-4 mr-2 text-ash" />
                  Font Size
                </label>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize(Math.max(12, fontSize - 2))}
                    className="border-rule text-bone hover:bg-flap"
                    aria-label="Decrease font size"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                  <span className="text-bone min-w-[3rem] text-center">{fontSize}px</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setFontSize(Math.min(24, fontSize + 2))}
                    className="border-rule text-bone hover:bg-flap"
                    aria-label="Increase font size"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* High Contrast Toggle */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-bone flex items-center">
                  <Eye className="h-4 w-4 mr-2 text-ash" />
                  High Contrast
                </label>
                <Button
                  variant={highContrast ? "default" : "outline"}
                  size="sm"
                  onClick={() => setHighContrast(!highContrast)}
                  className={`w-full ${
                    highContrast
                      ? "bg-emerald text-primary-foreground hover:bg-emerald/85"
                      : "border-rule text-bone hover:bg-flap"
                  }`}
                  aria-pressed={highContrast}
                >
                  {highContrast ? "Enabled" : "Disabled"}
                </Button>
              </div>

              {/* Reduced Motion Toggle */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-bone flex items-center">
                  <VolumeX className="h-4 w-4 mr-2 text-ash" />
                  Reduced Motion
                </label>
                <Button
                  variant={reducedMotion ? "default" : "outline"}
                  size="sm"
                  onClick={() => setReducedMotion(!reducedMotion)}
                  className={`w-full ${
                    reducedMotion
                      ? "bg-emerald text-primary-foreground hover:bg-emerald/85"
                      : "border-rule text-bone hover:bg-flap"
                  }`}
                  aria-pressed={reducedMotion}
                >
                  {reducedMotion ? "Enabled" : "Disabled"}
                </Button>
              </div>

              {/* Focus Indicators Toggle */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-bone flex items-center">
                  <Keyboard className="h-4 w-4 mr-2 text-ash" />
                  Show Focus Indicators
                </label>
                <Button
                  variant={showFocus ? "default" : "outline"}
                  size="sm"
                  onClick={() => setShowFocus(!showFocus)}
                  className={`w-full ${
                    showFocus
                      ? "bg-emerald text-primary-foreground hover:bg-emerald/85"
                      : "border-rule text-bone hover:bg-flap"
                  }`}
                  aria-pressed={showFocus}
                >
                  {showFocus ? "Enabled" : "Disabled"}
                </Button>
              </div>

              {/* Reset Button */}
              <div className="pt-3 border-t border-rule">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetSettings}
                  className="w-full"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset to Default
                </Button>
              </div>

              {/* Keyboard Shortcuts Info */}
              <div className="text-xs text-ash space-y-1">
                <p><strong>Keyboard Shortcuts:</strong></p>
                <p>Tab (from top of page): Skip to main content</p>
                <p>Escape: Close this panel</p>
                <p>Tab: Navigate between elements</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
