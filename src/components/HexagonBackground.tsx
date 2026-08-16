"use client"

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { cn } from "@/src/lib/utils"
import { motion, useSpring, useMotionValue } from "motion/react"

export interface HexagonBackgroundProps {
  className?: string
  children?: React.ReactNode
  /** Base hexagon width in pixels */
  hexagonSize?: number
  /** Gap between hexagons in pixels */
  hexagonMargin?: number
  /** Glow color on hover */
  glowColor?: string
  /** Base border color */
  borderColor?: string
}

export function HexagonBackground({
  className,
  children,
  hexagonSize = 60,
  hexagonMargin = 2,
  glowColor = "rgba(168, 85, 247, 0.8)", // Light Purple (Purple 500)
  borderColor = "rgba(107, 33, 168, 0.3)", // Dark Purple (Purple 800)
}: HexagonBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [grid, setGrid] = useState({ rows: 0, cols: 0, scale: 1 })
  
  // Use motion values for smooth mouse tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  // Add spring physics for smoothing
  const springConfig = { damping: 25, stiffness: 150 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)
  
  const [smoothPos, setSmoothPos] = useState({ x: 0, y: 0 })

  const hexWidth = hexagonSize
  const hexHeight = hexagonSize * 1.15
  const rowSpacing = hexagonSize * 0.86

  const updateGrid = useCallback(() => {
    const container = containerRef.current
    if (!container) return

    const { width, height } = container.getBoundingClientRect()
    const scale = Math.max(1, Math.min(width, height) / 800)
    const scaledSize = hexagonSize * scale

    const cols = Math.ceil(width / scaledSize) + 4
    const rows = Math.ceil(height / (scaledSize * 0.86)) + 4

    setGrid({ rows, cols, scale })
  }, [hexagonSize])

  useEffect(() => {
    updateGrid()
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    // Sync smooth motion values to state for the radial gradient
    const unsubscribeX = smoothX.on("change", (v) => setSmoothPos(prev => ({ ...prev, x: v })))
    const unsubscribeY = smoothY.on("change", (v) => setSmoothPos(prev => ({ ...prev, y: v })))

    window.addEventListener("mousemove", handleMouseMove)
    const ro = new ResizeObserver(updateGrid)
    ro.observe(container)
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      ro.disconnect()
      unsubscribeX()
      unsubscribeY()
    }
  }, [updateGrid, mouseX, mouseY, smoothX, smoothY])

  const scaledHexWidth = hexWidth * grid.scale
  const scaledHexHeight = hexHeight * grid.scale
  const scaledRowSpacing = rowSpacing * grid.scale
  const scaledMargin = hexagonMargin * grid.scale

  const hexagonStyle = useMemo(
    () => ({
      width: scaledHexWidth,
      height: scaledHexHeight,
      marginLeft: scaledMargin,
      "--glow-color": glowColor,
      "--border-color": borderColor,
      "--margin": `${scaledMargin}px`,
    }),
    [scaledHexWidth, scaledHexHeight, scaledMargin, glowColor, borderColor],
  )

  return (
    <div
      ref={containerRef}
      className={cn("fixed inset-0 overflow-hidden bg-neutral-950 z-0", className)}
    >
      {/* Hexagon grid */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: grid.rows }).map((_, rowIndex) => {
          const isOddRow = rowIndex % 2 === 1
          const marginLeft = isOddRow ? -(scaledHexWidth / 2) : 0

          return (
            <div
              key={rowIndex}
              className="flex"
              style={{
                marginTop: rowIndex === 0 ? -scaledHexHeight * 0.5 : -scaledRowSpacing * 0.16,
                marginLeft: marginLeft - scaledHexWidth,
              }}
            >
              {Array.from({ length: grid.cols }).map((_, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={cn(
                    "relative shrink-0 transition-all duration-500 ease-out",
                    "[clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]",
                    // Border layer
                    "before:absolute before:inset-0 before:bg-[var(--border-color)]",
                    "before:transition-all before:duration-500 before:ease-out",
                    // Inner fill
                    "after:absolute after:inset-[var(--margin)] after:bg-neutral-950",
                    "after:[clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]",
                    "after:transition-all after:duration-300 after:ease-out",
                    // Hover effects (Neon Glow)
                    "hover:before:bg-[var(--glow-color)] hover:before:duration-150",
                    "hover:after:bg-neutral-900 hover:after:duration-150",
                    "hover:before:shadow-[0_0_30px_var(--glow-color)]",
                    "hover:z-10 hover:scale-105",
                  )}
                  style={hexagonStyle as React.CSSProperties}
                />
              ))}
            </div>
          )
        })}
      </div>

      {/* Mouse Spotlight Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `radial-gradient(800px circle at ${smoothPos.x}px ${smoothPos.y}px, rgba(168, 85, 247, 0.15), transparent 80%)`,
        }}
      />

      {/* Ambient glow overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(ellipse at 30% 20%, rgba(107, 33, 168, 0.2) 0%, transparent 50%),
                       radial-gradient(ellipse at 70% 80%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)`,
        }}
      />

      {/* Vignette for depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-15" />

      {/* Content layer */}
      {children && <div className="relative z-20 h-full w-full">{children}</div>}
    </div>
  )
}
