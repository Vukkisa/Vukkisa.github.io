import { useEffect, useRef, useState } from 'react'

/** True when the visitor asks for reduced motion (updates live). */
export function useReducedMotion() {
  const [reduce, setReduce] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduce(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduce
}

/**
 * A slow tour through a list of areas, for hero prototypes. Priority: what the visitor points at,
 * then what they chose, then the tour. The tour never runs with reduced motion, and it stops while the
 * figure is hovered, off screen, paused, or when something is chosen.
 */
export function useTour<K extends string>(keys: readonly K[], every = 5000) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const [hovered, setHovered] = useState<K | null>(null)
  const [pinned, setPinned] = useState<K | null>(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hold, setHold] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const touring = playing && !reduce && !hold && visible && pinned === null
  useEffect(() => {
    if (!touring) return
    const id = window.setInterval(() => setStep(s => (s + 1) % keys.length), every)
    return () => window.clearInterval(id)
  }, [touring, keys.length, every])

  const active: K | null = hovered ?? pinned ?? (playing && !reduce ? keys[step] : null)
  return { ref, reduce, active, pinned, playing, setHovered, setPinned, setPlaying, setHold }
}
