import { useEffect, useState } from 'react'
import { useInView } from 'motion/react'
import type { RefObject } from 'react'

/**
 * Drives a looping illustration: returns an increasing tick only while the
 * element is on screen, so off-screen animations don't burn CPU.
 */
export function useLoop(ref: RefObject<Element | null>, ms: number) {
  const inView = useInView(ref, { amount: 0.35 })
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!inView) return
    setTick((t) => t + 1)
    const id = window.setInterval(() => setTick((t) => t + 1), ms)
    return () => window.clearInterval(id)
  }, [inView, ms])
  return { tick, inView }
}

/**
 * Plays an illustration's sequence a single time: nothing happens until the element first
 * scrolls into view, then `tick` counts 1..steps every `ms` and stops for good.
 */
export function usePlayOnce(ref: RefObject<Element | null>, ms: number, steps: number, delay = 0) {
  const started = useInView(ref, { once: true, amount: 0.35 })
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!started) return
    let id = 0
    const kick = window.setTimeout(() => {
      setTick(1)
      id = window.setInterval(() => {
        setTick((t) => {
          if (t + 1 >= steps) window.clearInterval(id)
          return Math.min(t + 1, steps)
        })
      }, ms)
    }, delay)
    return () => { window.clearTimeout(kick); window.clearInterval(id) }
  }, [started, ms, steps, delay])
  return { tick, started, done: tick >= steps }
}
