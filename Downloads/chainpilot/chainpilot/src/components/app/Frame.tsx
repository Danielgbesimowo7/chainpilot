import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Icon, I, Sidebar } from '../Dashboard'

export const ease = [0.16, 1, 0.3, 1] as const

export const P = {
  check: 'M12 21a9 9 0 100-18 9 9 0 000 18zM8 12.3l2.7 2.7L16 9.5',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  pencil: 'M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19zM14.5 6.5l3 3',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10 11v5M14 11v5',
  crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',
  shieldUser: 'M12 3l7 3v5.5c0 4.5-3 7.5-7 9.5-4-2-7-5-7-9.5V6zM12 11a2 2 0 100-4 2 2 0 000 4zM8.5 15.5c.6-1.5 1.8-2.2 3.5-2.2s2.9.7 3.5 2.2',
  addTeam: 'M10 12a4 4 0 100-8 4 4 0 000 8zM3 20v-1a5 5 0 015-5h4M18 14v6M15 17h6',
  loader: 'M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8',
  chev: 'M6 9l6 6 6-6',
  minus: 'M6 12h12',
  arrowR: 'M4 12h16M14 6l6 6-6 6',
}

const MotionDiv = motion.div
const view = { once: true, amount: 0.05 } as const

/** Fade/slide-in wrapper used by every block on the app pages. */
export function In({ delay = 0, className = '', style, children, x = 0 }: { delay?: number; className?: string; style?: React.CSSProperties; children: ReactNode; x?: number }) {
  return (
    <MotionDiv className={className} style={style} initial={{ opacity: 0, y: 18, x }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={view} transition={{ delay, duration: 0.7, ease }}>
      {children}
    </MotionDiv>
  )
}

export const Title = ({ children }: { children: ReactNode }) => <p className="text-[20px] font-semibold leading-[normal] text-[#95959c]">{children}</p>

export function Btn({ children, tone = 'surface', onClick, className = '' }: { children: ReactNode; tone?: 'surface' | 'brand' | 'ghost'; onClick?: () => void; className?: string }) {
  const t = tone === 'brand' ? 'bg-brand hover:brightness-110' : tone === 'surface' ? 'bg-[#272727] hover:bg-[#303030]' : 'hover:bg-white/[0.04]'
  return (
    <motion.button type="button" onClick={onClick} whileTap={{ scale: 0.97 }} className={`flex items-center gap-1 rounded-[8px] border-2 ${tone === 'ghost' ? 'border-[rgba(207,207,207,0.2)]' : 'border-[rgba(170,206,255,0.11)]'} p-2 text-[16px] font-medium text-white transition-colors ${t} ${className}`}>
      {children}
    </motion.button>
  )
}

const Div = () => <span className="h-[30px] w-px bg-white/10" />

export function IconCluster() {
  return (
    <div className="flex items-center gap-2">
      <span className="rounded-full border border-[#232323] p-2 text-[#cfcfcf]/80"><Icon d={I.clock} size={19} /></span>
      <span className="rounded-full border border-[#232323] p-2 text-[#cfcfcf]/80"><Icon d={I.moon} size={19} /></span>
      <span className="relative rounded-full border border-[#232323] p-2 text-[#cfcfcf]/80">
        <Icon d={I.bell} size={19} />
        <motion.span className="absolute left-[18px] top-[-2px] flex size-4 items-center justify-center rounded-full bg-danger text-[10.667px] font-medium text-[#e6edf3]" animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>3</motion.span>
      </span>
    </div>
  )
}

export function TopBar({ crumbs, right, divBefore = false }: { crumbs: string[]; right: ReactNode; divBefore?: boolean }) {
  return (
    <div className="absolute left-[300px] top-0 z-20 flex h-[64px] w-[1140px] items-center justify-between border-b border-[#232323] bg-[#171717] py-[14px] pl-7 pr-8">
      <div className="flex items-end gap-[2px]">
        {crumbs.map((c, i) => i < crumbs.length - 1 ? (
          <div key={c} className="flex items-start gap-[2px] text-[16px] font-medium text-[rgba(149,149,156,0.4)]">{c}<Icon d={I.right} size={20} /></div>
        ) : <p key={c} className="text-[18px] font-medium text-[#cfcfcf]">{c}</p>)}
      </div>
      <div className="flex items-center gap-5">
        {divBefore && <Div />}
        {right}
      </div>
    </div>
  )
}
export { Div }

/** A fixed-size app screen, the same size the page has in Figma. */
export function Frame({ active, height, crumbs, right, divBefore, children }: { active: string; height: number; crumbs: string[]; right: ReactNode; divBefore?: boolean; children: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-[#191919] font-sans leading-[normal] text-[#cfcfcf]" style={{ width: 1440, height }}>
      <Sidebar active={active} links />
      <TopBar crumbs={crumbs} right={right} divBefore={divBefore} />
      {children}
    </div>
  )
}
