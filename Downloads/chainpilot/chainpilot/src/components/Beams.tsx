import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

import r28 from '../assets/glow/r28.svg'
import r29 from '../assets/glow/r29.svg'
import r30 from '../assets/glow/r30.svg'
import r31 from '../assets/glow/r31.svg'
import r32 from '../assets/glow/r32.svg'
import r33 from '../assets/glow/r33.svg'
import e10 from '../assets/glow/e10.svg'
import e22 from '../assets/glow/e22.svg'
import e23 from '../assets/glow/e23.svg'
import e24 from '../assets/glow/e24.svg'
import e25 from '../assets/glow/e25.svg'
import e26 from '../assets/glow/e26.svg'
import heroEdge from '../assets/glow/hero-edge.svg'
import pipeSource from '../assets/glow/pipe/source.svg'
import mid7 from '../assets/glow/pipe/mid-7.svg'
import mid11 from '../assets/glow/pipe/mid-11.svg'
import mid14 from '../assets/glow/pipe/mid-14.svg'
import mid15 from '../assets/glow/pipe/mid-15.svg'
import mid18 from '../assets/glow/pipe/mid-18.svg'
import mid19 from '../assets/glow/pipe/mid-19.svg'
import mid22 from '../assets/glow/pipe/mid-22.svg'
import mid23 from '../assets/glow/pipe/mid-23.svg'
import mid26 from '../assets/glow/pipe/mid-26.svg'
import mid27 from '../assets/glow/pipe/mid-27.svg'
import mid30 from '../assets/glow/pipe/mid-30.svg'
import mid31 from '../assets/glow/pipe/mid-31.svg'
import bend10 from '../assets/glow/pipe/bend-10.svg'
import bend13 from '../assets/glow/pipe/bend-13.svg'
import bend16 from '../assets/glow/pipe/bend-16.svg'
import bend17 from '../assets/glow/pipe/bend-17.svg'
import bend20 from '../assets/glow/pipe/bend-20.svg'
import bend21 from '../assets/glow/pipe/bend-21.svg'
import bend24 from '../assets/glow/pipe/bend-24.svg'
import bend25 from '../assets/glow/pipe/bend-25.svg'
import bend28 from '../assets/glow/pipe/bend-28.svg'
import bend29 from '../assets/glow/pipe/bend-29.svg'
import bend32 from '../assets/glow/pipe/bend-32.svg'
import bend33 from '../assets/glow/pipe/bend-33.svg'

/*
 * All the fire on the page is built from the design's own glow layers: flat orange / white shapes with a
 * fixed gaussian blur, blended with plus-lighter. They are drawn steady (no flicker); the only motion is a
 * one-time ignition when they first appear.
 */

const ease = [0.16, 1, 0.3, 1] as const
const ADD: CSSProperties = { mixBlendMode: 'plus-lighter' }

/** A design glow layer: `box` is the layer's frame, `inset` how far its blurred artwork bleeds past it (CSS inset shorthand). */
function Layer({ src, x, y, w, h, inset, flip }: { src: string; x: number; y: number; w: number; h: number; inset: string; flip?: boolean }) {
  return (
    <div className="absolute" style={{ left: x, top: y, width: w, height: h, transform: flip ? 'scaleY(-1)' : undefined, ...ADD }}>
      <div className="absolute" style={{ inset }}>
        <img alt="" src={src} className="block size-full max-w-none" draggable={false} />
      </div>
    </div>
  )
}

/** A glow layer placed by its centre (artwork size = the exported SVG size). */
function Glow({ src, cx, cy, w, h, rot }: { src: string; cx: number; cy: number; w: number; h: number; rot?: boolean }) {
  return (
    <img
      alt="" src={src} draggable={false}
      className="absolute block max-w-none"
      style={{ left: cx - w / 2, top: cy - h / 2, width: w, height: h, transform: rot ? 'rotate(90deg)' : undefined, ...ADD }}
    />
  )
}

/** Soft diagonal spotlight shafts in the top corners of the hero. */
export function Spotlights() {
  const shaft = 'absolute origin-top bg-gradient-to-b from-white/[0.13] via-white/[0.04] to-transparent blur-2xl'
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden">
      <div className="absolute -left-24 -top-16 h-[860px] w-[560px] animate-spot origin-top-left" style={{ animationDelay: '-2s' }}>
        <div className={`${shaft} left-10 top-0 h-full w-[200px] -rotate-[24deg]`} />
        <div className={`${shaft} left-[120px] top-0 h-[90%] w-[170px] -rotate-[36deg] opacity-70`} />
      </div>
      <div className="absolute -right-24 -top-16 h-[860px] w-[560px] animate-spot origin-top-right" style={{ animationDelay: '-5s' }}>
        <div className={`${shaft} right-10 top-0 h-full w-[200px] rotate-[24deg]`} />
        <div className={`${shaft} right-[120px] top-0 h-[90%] w-[170px] rotate-[36deg] opacity-70`} />
      </div>
    </div>
  )
}

/* ---------- hero: neon pipes plugging into the dashboard (design Group 35 / 36) ---------- */

// Each pipe is one line drawn six ways (orange + white, at increasing blur); the design stacks two copies for intensity.
const MID: [string, string][] = [
  [mid7, '-21px -9.9% -18px -9.9%'], [mid14, '-9.6px -3.63% -6.6px -3.63%'], [mid18, '-14.2px -6.16% -11.2px -6.16%'],
  [mid22, '-8px -2.75% -5px -2.75%'], [mid26, '-18.8px -8.69% -15.8px -8.69%'], [mid30, '-27.8px -13.64% -24.8px -13.64%'],
  [mid11, '-19px -9.9% -18px -9.9%'], [mid15, '-7.6px -3.63% -6.6px -3.63%'], [mid19, '-12.2px -6.16% -11.2px -6.16%'],
  [mid23, '-6px -2.75% -5px -2.75%'], [mid27, '-16.8px -8.69% -15.8px -8.69%'], [mid31, '-25.8px -13.64% -24.8px -13.64%'],
]
const BEND: [string, string][] = [
  [bend10, '-51.68% -9.96% -51.11% -10.39%'], [bend16, '-21.47% -3.65% -20.89% -4.08%'], [bend20, '-33.66% -6.2% -33.08% -6.63%'],
  [bend24, '-17.23% -2.77% -16.65% -3.2%'], [bend28, '-45.85% -8.74% -45.27% -9.17%'], [bend32, '-69.71% -13.72% -69.13% -14.16%'],
  [bend13, '-49.03% -9.96% -48.84% -10.11%'], [bend17, '-18.82% -3.65% -18.63% -3.8%'], [bend21, '-31.01% -6.2% -30.82% -6.34%'],
  [bend25, '-14.58% -2.77% -14.38% -2.91%'], [bend29, '-43.2% -8.74% -43.01% -8.89%'], [bend33, '-67.06% -13.72% -66.86% -13.87%'],
]

function PipeSet() {
  return (
    <>
      {BEND.map(([src, inset]) => <Layer key={`t${src}`} src={src} x={72} y={93.68} w={180.696} h={37.73} inset={inset} flip />)}
      {MID.map(([src, inset]) => <Layer key={`m${src}`} src={src} x={73.15} y={193.85} w={181.851} h={0} inset={inset} />)}
      {BEND.map(([src, inset]) => <Layer key={`b${src}`} src={src} x={72} y={256.31} w={180.696} h={37.73} inset={inset} />)}
    </>
  )
}

/** Pipes on one side of the hero dashboard. Positioned against the 1098px dashboard wrapper. */
export function HeroPipes({ side }: { side: 'left' | 'right' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[100px] z-0 hidden h-[376px] w-[255px] xl:block"
      style={side === 'left' ? { left: -245 } : { right: -245, transform: 'scaleX(-1)' }}
    >
      <Layer src={pipeSource} x={0} y={0} w={89} h={376} inset="-33.4% -141.12%" />
      <PipeSet />
      <PipeSet />
    </div>
  )
}

/** Light spilling out of the hero dashboard's side edges where the pipes plug in (design Ellipse 10 / 11). Sits above the dashboard. */
export function HeroEdgeGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden xl:block">
      <Layer src={heroEdge} x={0} y={119} w={23} h={376} inset="-38.96% -636.96%" />
      <Layer src={heroEdge} x={1075} y={119} w={23} h={376} inset="-38.96% -636.96%" />
    </div>
  )
}

/* ---------- closing CTA: beam of light shooting up out of the dashboard ---------- */

// Centres are relative to the dashboard's top-left corner (design: dashboard at x=403, y=393, 910px wide).
type G = { src: string; cx: number; cy: number; w: number; h: number; rot?: boolean }
const CTA_BACK: G[] = [
  { src: r32, cx: -1.5, cy: 197, w: 146.6, h: 547.6 }, // left side
  { src: r32, cx: 909.5, cy: 202, w: 146.6, h: 547.6 }, // right side
  { src: e26, cx: 373.5, cy: -10.5, w: 151.4, h: 941.4, rot: true }, // long glow along the top edge
  { src: e22, cx: 605.5, cy: -85.5, w: 370.2, h: 382.2 }, // flare where the beam leaves the dashboard
  { src: e23, cx: 605, cy: -8, w: 259.2, h: 429.2, rot: true }, // short glow along the top edge
]
const CTA_BEAM: G[] = [
  { src: r28, cx: 603.5, cy: -179.5, w: 95.4, h: 484.4 }, // orange body
  { src: r30, cx: 603.5, cy: -179.5, w: 63.2, h: 452.2 }, // orange body, tight
  { src: r29, cx: 603, cy: -179.5, w: 78.4, h: 484.4 }, // white core
  { src: r31, cx: 603, cy: -179.5, w: 46.2, h: 452.2 }, // white core, tight
  { src: e25, cx: 606.71, cy: -290.88, w: 234.088, h: 480.815 }, // glow round the upper beam
]
const CTA_FRONT: G[] = [
  { src: e10, cx: 9.53, cy: 254.43, w: 261.894, h: 554.454 }, // left edge
  { src: e10, cx: 900.47, cy: 254.43, w: 261.894, h: 554.454 }, // right edge
  { src: e24, cx: 664.67, cy: -2.47, w: 263.318, h: 787.033, rot: true }, // top edge, right half
  { src: r33, cx: 7.5, cy: 219, w: 146.6, h: 547.6 }, // left side
  { src: r32, cx: 909.5, cy: 223, w: 146.6, h: 547.6 }, // right side
]

const inView = { once: true, amount: 0.15 } as const

/** Glow behind the CTA dashboard, including the vertical beam. Render before the dashboard. */
export function CtaGlowBack() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
      <motion.div className="absolute inset-0" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={inView} transition={{ duration: 1.2, delay: 0.3, ease }}>
        {CTA_BACK.map((g, i) => <Glow key={i} {...g} />)}
      </motion.div>
      {/* the beam ignites upward from the dashboard's top edge once, then holds */}
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: '603px 34px' }}
        initial={{ scaleY: 0, opacity: 0 }} whileInView={{ scaleY: 1, opacity: 1 }} viewport={inView} transition={{ duration: 1.4, delay: 0.2, ease }}
      >
        {CTA_BEAM.map((g, i) => <Glow key={i} {...g} />)}
      </motion.div>
    </div>
  )
}

/** Light the beam throws over the CTA dashboard's edges. Render after the dashboard. */
export function CtaGlowFront() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={inView} transition={{ duration: 1.2, delay: 0.5, ease }}
    >
      {CTA_FRONT.map((g, i) => <Glow key={i} {...g} />)}
    </motion.div>
  )
}
