import { motion } from 'motion/react'
import type { CSSProperties, ReactNode } from 'react'
import { CHAIN_LABEL } from './ui/ChainIcon'
import type { Chain } from './ui/ChainIcon'
import { CountUp } from './ui/CountUp'
import { LogoMark } from './ui/Logo'
import { OVERVIEW_BASE, OVERVIEW_IN, OVERVIEW_OUT, ptsArea, ptsPath } from '../data/chart'
import logoEthereum from '../assets/dashboard/logo-ethereum.svg'
import logoSolana from '../assets/dashboard/logo-solana.png'
import logoArbitrum from '../assets/dashboard/logo-arbitrum.png'
import logoPolygon from '../assets/dashboard/logo-polygon.svg'
import logoBase from '../assets/dashboard/logo-base.svg'
import dotSuccess from '../assets/dashboard/dot-success.svg'
import dotWarning from '../assets/dashboard/dot-warning.svg'
import dotInfo from '../assets/dashboard/dot-info.svg'
import dotNeutral from '../assets/dashboard/dot-neutral.svg'
import dotDanger from '../assets/dashboard/dot-danger.svg'
import dotViolet from '../assets/dashboard/dot-violet.svg'
import signer1 from '../assets/dashboard/signer-1.jpg'
import signer2 from '../assets/dashboard/signer-2.jpg'
import signer3 from '../assets/dashboard/signer-3.jpg'
import team1 from '../assets/dashboard/team-1.png'
import team2 from '../assets/dashboard/team-2.png'
import team3 from '../assets/dashboard/team-3.png'
import team4 from '../assets/dashboard/team-4.png'
import profile from '../assets/dashboard/profile.png'
import iconAlert from '../assets/dashboard/icon-alert.svg'
import iconFilter from '../assets/dashboard/icon-filter.svg'
import iconCopy from '../assets/dashboard/icon-copy.svg'
import iconSign from '../assets/dashboard/icon-sign.svg'
import iconArrowRight from '../assets/dashboard/icon-arrow-right.svg'
import iconArrowUpRight from '../assets/dashboard/icon-arrow-up-right.svg'
import iconArrowDownLeft from '../assets/dashboard/icon-arrow-down-left.svg'
import iconSignature from '../assets/dashboard/icon-signature.svg'

/** The dashboard is drawn at the exact size of the Figma "Dashboard overview — v2" frame (1440 x 1773). */
export const DASHBOARD_SIZE = { width: 1440, height: 1773 }

const ease = [0.16, 1, 0.3, 1] as const
const view = { once: true, amount: 0.05 } as const

export function Icon({ d, size = 20, className, sw = 1.6 }: { d: string; size?: number; className?: string; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export const I = {
  home: 'M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-5H9v5H5a1 1 0 01-1-1z',
  wallet: 'M3 7a2 2 0 012-2h13v3M3 7v10a2 2 0 002 2h15V8H5a2 2 0 01-2-1zM16 13.5h2',
  pay: 'M4 10l7-7 9 9-7 7zM8.5 8.5h.01',
  chart: 'M5 20V10M10 20V4M15 20v-7M20 20V8',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4',
  users: 'M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20M10 12a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1.5a3.5 3.5 0 00-2.5-3.3M15.5 5.2a3.5 3.5 0 010 6.6',
  shield: 'M12 3l7 3v5.5c0 4.5-3 7.5-7 9.5-4-2-7-5-7-9.5V6zM12 10v4M12 8h.01',
  log: 'M6 3h8l4 4v14H6zM14 3v4h4M11 16a2 2 0 100-4 2 2 0 000 4zM12.5 15.5L15 18',
  alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6zM12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8',
  info: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 8h.01',
  search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  moon: 'M20 14A8 8 0 1110 4a6.5 6.5 0 0010 10z',
  bell: 'M6 9a6 6 0 1112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0',
  plus: 'M12 5v14M5 12h14',
  arrowRight: 'M4 12h16M14 6l6 6-6 6',
  upRight: 'M7 17L17 7M8 7h9v9',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  sidebar: 'M4 5h16v14H4zM14 5v14',
}

/* ---------- shared bits ---------- */

function Box({ x, y, w, h, delay = 0, className = '', children }: { x: number; y: number; w: number; h: number; delay?: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={`absolute rounded-[12px] border border-[#232323] bg-white/[0.01] ${className}`}
      style={{ left: x, top: y, width: w, height: h }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={view}
      transition={{ delay, duration: 0.75, ease }}
    >
      {children}
    </motion.div>
  )
}

const Title = ({ children }: { children: ReactNode }) => <p className="text-[20px] font-semibold leading-[normal] text-[#95959c]">{children}</p>

function LiveDot({ size = 12 }: { size?: number }) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      <span className="absolute inset-0 animate-ping-ring rounded-full bg-success/50" />
      <span className="relative inline-flex size-full items-center justify-center rounded-full bg-success/25">
        <span className="size-[62%] rounded-full bg-success" />
      </span>
    </span>
  )
}

/* ---------- sidebar ---------- */

type Item = { label: string; icon: string; size?: number; badge?: number; active?: boolean; href?: string }
const NAV: { group: string; items: Item[] }[] = [
  { group: 'Main', items: [
    { label: 'Dashboard', icon: I.home, size: 20, active: true }, { label: 'Wallets', icon: I.wallet, size: 18 },
    { label: 'Payments', icon: I.pay, size: 18, badge: 3 }, { label: 'Analytics', icon: I.chart, size: 18 },
  ] },
  { group: 'Governance', items: [
    { label: 'Proposals', icon: I.doc, size: 18 }, { label: 'Signers', icon: I.users, size: 18 }, { label: 'Permissions', icon: I.shield, size: 18 },
  ] },
  { group: 'Monitoring', items: [
    { label: 'Audit logs', icon: I.log, size: 18 }, { label: 'Risk alerts', icon: I.alert, size: 18, badge: 2 },
  ] },
]

const GroupLabel = ({ children, open }: { children: ReactNode; open?: boolean }) => (
  <div className="flex items-center gap-2 px-2 text-[16px] font-medium text-[rgba(149,149,156,0.4)]">
    <Icon d={I.down} size={20} className={open ? '' : ''} />{children}
  </div>
)

function NavRow({ it, delay }: { it: Item; delay: number }) {
  const Tag = it.href ? motion.a : motion.div
  return (
    <Tag
      {...(it.href ? { href: it.href } : {})}
      initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ delay, duration: 0.5, ease }}
      className={`flex items-center justify-between rounded-[8px] p-2 ${it.active ? 'bg-white/[0.07]' : it.href ? 'transition-colors hover:bg-white/[0.04]' : ''}`}
    >
      <div className="flex items-center gap-3">
        <Icon d={it.icon} size={it.size ?? 18} className={it.active ? 'text-[#cfcfcf]' : 'text-[#727279]'} />
        <p className={`text-[18px] leading-[normal] ${it.active ? 'text-[#cfcfcf]' : 'text-[#727279]'}`}>{it.label}</p>
      </div>
      {it.badge && <span className="flex size-[18px] items-center justify-center rounded-full bg-brand text-[12px] font-medium text-[#e6edf3]">{it.badge}</span>}
    </Tag>
  )
}

const ROUTES: Record<string, string> = { Dashboard: '#/dashboard', Wallets: '#/wallets', Payments: '#/payments', Permissions: '#/permissions' }

export function Sidebar({ active = 'Dashboard', links = false }: { active?: string; links?: boolean }) {
  return (
    <div className="absolute left-0 top-0 flex h-[1024px] w-[300px] flex-col items-center justify-between border-r border-[#232323] bg-[#171717] p-4">
      <div className="flex w-[270px] flex-col gap-6">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LogoMark size={32} />
              <p className="text-[20px] font-medium text-white">Chain Pilot</p>
            </div>
            <Icon d={I.sidebar} size={24} className="text-[#cfcfcf]/70" />
          </div>
          <div className="flex items-center gap-3 rounded-[8px] bg-white/[0.03] px-2 py-3">
            <Icon d={I.search} size={20} className="text-[#727279]" />
            <p className="text-[16px] text-[#727279]">Search anything...</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {NAV.map((g, gi) => (
            <div key={g.group} className={gi ? 'border-t border-white/[0.06] pt-4' : ''}>
              <div className="flex flex-col gap-3">
                <GroupLabel>{g.group}</GroupLabel>
                <div className="flex flex-col gap-2">
                  {g.items.map((it, i) => <NavRow key={it.label} it={{ ...it, active: it.label === active, href: links ? ROUTES[it.label] : undefined }} delay={0.4 + gi * 0.12 + i * 0.06} />)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex w-[267px] flex-col gap-6">
        <div className="flex flex-col gap-3">
          <GroupLabel>Account</GroupLabel>
          <div className="flex flex-col gap-2">
            <NavRow it={{ label: 'Settings', icon: I.settings }} delay={1} />
            <NavRow it={{ label: 'Help', icon: I.info }} delay={1.06} />
          </div>
        </div>
        <div className="h-[56px] rounded-[8px] bg-[#1c1c1c] p-1">
          <div className="flex size-full items-center justify-between rounded-[6px] bg-white/[0.03] px-3 py-1">
            <div className="flex items-center gap-2">
              <img src={profile} alt="Daniel Gbesimowo" width={28} height={28} className="block size-7 shrink-0" />
              <div className="flex w-[142px] flex-col gap-[2px] font-medium">
                <p className="text-[14px] leading-[normal] text-[#cdcdcd]">Daniel Gbesimowo</p>
                <p className="text-[12px] leading-[normal] text-[rgba(149,149,156,0.57)]">Treasury Lead</p>
              </div>
            </div>
            <Icon d={I.down} size={20} className="text-[#cfcfcf]/70" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- top bar ---------- */

export const TEAM: { n: string; img: string }[] = [
  { n: 'Maya Rodriguez', img: team1 }, { n: 'Amare Lee', img: team2 }, { n: 'Daniel Ross', img: team3 }, { n: 'Priya Solis', img: team4 },
]

export const ringBtn = 'flex items-center rounded-[8px] border-2 border-[rgba(170,206,255,0.11)] p-2 gap-1'

function TopBar() {
  return (
    <div className="absolute left-[300px] top-0 flex h-[64px] w-[1140px] items-center justify-between border-b border-[#232323] bg-[#171717] py-[14px] pl-7 pr-8">
      <div className="flex items-center gap-6">
        <div className="flex items-end gap-[2px]">
          <div className="flex items-start gap-[2px] text-[16px] font-medium text-[rgba(149,149,156,0.4)]">Main<Icon d={I.right} size={20} /></div>
          <p className="text-[18px] font-medium text-[#cfcfcf]">Dashboard</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-[#272727] p-2">
          <LiveDot size={12} />
          <p className="text-[12px] font-medium text-[#cfcfcf]">All chains Live</p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        <div className="flex items-center">
          {TEAM.map((m, i) => (
            <motion.span key={m.n} className="-mr-3 inline-flex" initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ delay: 0.5 + i * 0.08, type: 'spring', stiffness: 380, damping: 18 }}>
              <img src={m.img} alt={m.n} width={28} height={28} className="block size-7" />
            </motion.span>
          ))}
          <span className="rounded-[20px] bg-[#303030] p-1 text-[12px] font-medium text-[#cfcfcf]">+5</span>
        </div>
        <span className="h-[30px] w-px bg-white/10" />
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-[#232323] p-2 text-[#cfcfcf]/80"><Icon d={I.clock} size={19} /></span>
          <span className="rounded-full border border-[#232323] p-2 text-[#cfcfcf]/80"><Icon d={I.moon} size={19} /></span>
          <span className="relative rounded-full border border-[#232323] p-2 text-[#cfcfcf]/80">
            <Icon d={I.bell} size={19} />
            <motion.span
              className="absolute left-[18px] top-[-2px] flex size-4 items-center justify-center rounded-full bg-danger text-[10.667px] font-medium text-[#e6edf3]"
              animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >3</motion.span>
          </span>
        </div>
        <span className="h-[30px] w-px bg-white/10" />
        <div className={`${ringBtn} bg-[#272727] text-[16px] font-medium text-white`}>Export <Icon d={I.down} size={20} /></div>
        <div className={`${ringBtn} bg-brand text-[16px] font-medium text-white`}><Icon d={I.plus} size={20} />New payment</div>
      </div>
    </div>
  )
}

/* ---------- KPIs ---------- */

const KPI_GLOW: CSSProperties = {
  background: 'radial-gradient(ellipse 62% 55% at 58% 118%, rgba(242,72,0,0.34), rgba(242,72,0,0.12) 55%, transparent 80%)',
}

function Kpi({ i, label, foot, children, runway }: { i: number; label: string; foot: ReactNode; children: ReactNode; runway?: boolean }) {
  return (
    <motion.div
      className={`relative h-[143px] w-[252px] shrink-0 overflow-hidden rounded-[12px] border border-[#232323] ${runway ? 'bg-white/[0.01] px-4 py-3' : 'bg-[#1c1c1c] p-4'}`}
      initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ delay: 0.15 + i * 0.1, duration: 0.7, ease }}
    >
      <div className="pointer-events-none absolute inset-0" style={KPI_GLOW} />
      <motion.span
        className={`absolute left-0 h-5 w-1 rounded-l-[4px] bg-brand ${runway ? 'top-[13px]' : 'top-4'}`}
        initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={view} transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
      />
      <div className={`relative flex flex-col items-start ${runway ? 'gap-[9px]' : 'gap-2'}`}>
        <p className="text-[20px] font-medium leading-[normal] text-[#95959c]">{label}</p>
        <p className="font-['Segoe_UI',Inter,sans-serif] text-[36px] font-semibold leading-[normal] text-white/80">{children}</p>
        {foot}
      </div>
    </motion.div>
  )
}

const Delta = ({ v, tone }: { v: string; tone: 'ok' | 'up' }) => (
  <div className="flex items-center">
    <Icon d={I.upRight} size={20} className="text-success" />
    <span className={`rounded-[54px] p-1 text-[12px] font-medium ${tone === 'ok' ? 'bg-[rgba(0,254,190,0.12)] text-success' : 'bg-[rgba(0,254,190,0.12)] text-success'}`}>{v}</span>
  </div>
)

const Dot = () => <span className="size-1 rounded-full bg-[#95959c]" />

function KpiSection() {
  return (
    <div className="absolute left-[328px] top-[88px] flex w-[1080px] items-center gap-6">
      <Kpi i={0} label="Total Treasury" foot={
        <div className="flex items-center gap-2"><Delta v="+0.8%" tone="ok" /><Dot /><span className="text-[12px] text-[#95959c]">Last 7 days</span></div>
      }>
        <CountUp to={4.82} duration={1.8} format={(n) => `$${n.toFixed(2)}m`} />
      </Kpi>
      <Kpi i={1} label="Stablecoin Ratio" foot={
        <div className="flex items-center gap-2 py-1 text-[12px] text-[#95959c]"><span className="whitespace-pre">{'$2.96m   '}<b className="font-medium">USDC/DAI</b></span></div>
      }>
        <CountUp to={61.4} duration={1.8} format={(n) => `${n.toFixed(1)}%`} />
      </Kpi>
      <Kpi i={2} label="Monthly Burn" foot={
        <div className="flex items-center gap-2"><Delta v="+6.2%" tone="up" /><Dot /><span className="text-[12px] text-[#95959c]">MoM</span></div>
      }>
        <CountUp to={497} duration={1.8} format={(n) => `$${Math.round(n)}k`} />
      </Kpi>
      <Kpi i={3} runway label="Runway" foot={
        <div className="flex w-[219px] items-start justify-between">
          <span className="rounded-[54px] bg-[#272727] px-2 py-1 text-[12px] font-medium text-[rgba(207,207,207,0.48)]">At current burn</span>
          <div className="relative w-[108px]">
            <div className="absolute left-0 top-1 h-[2px] w-[108px] rounded-[9px] bg-[rgba(0,200,150,0.44)]" />
            <motion.div className="absolute left-0 top-1 h-[2px] rounded-[9px] bg-success" initial={{ width: 0 }} whileInView={{ width: 69.77 }} viewport={view} transition={{ delay: 1.2, duration: 1.2, ease }} />
            <div className="relative flex items-end gap-2 text-[8px] font-medium leading-[10px]">
              <span className="pt-[11px] text-success">Now</span>
              {['6 mo', '12 mo', '18 mo'].map((t) => (
                <span key={t} className="relative pt-[11px] text-[rgba(207,207,207,0.48)]">
                  <i className="absolute left-1/2 top-0 h-[9px] w-px bg-[rgba(207,207,207,0.3)]" />{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      }>
        <CountUp to={10} duration={1.4} format={(n) => `${Math.round(n)} months`} />
      </Kpi>
    </div>
  )
}

/* ---------- inflow vs outflow ---------- */

const Y_AXIS = ['$1m', '$800k', '$600k', '$400k', '$200k']
const X_AXIS = ['Jan', 'Feb', 'Mar', 'April', 'May', 'Jun']
const RANGES = ['30 days', '6 months', 'YTD', '1 year']

const Ring = ({ c }: { c: string }) => (
  <span className="inline-flex size-2 shrink-0 items-center justify-center rounded-full" style={{ background: c }}><span className="size-[3px] rounded-full bg-white" /></span>
)

function LegendLine({ c }: { c: string }) {
  return (
    <svg width="24" height="8" viewBox="0 0 24 8" aria-hidden="true">
      <path d="M0 4h24" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="4" r="3.2" fill={c} stroke="#fff" strokeWidth="1" />
    </svg>
  )
}

function ChartPanel() {
  const stats = [
    { l: 'Total Inflow', v: '$3.02m', f: <span>6 month period</span>, dot: '#00c896', w: 126, cls: 'rounded-l-[6px]' },
    { l: 'Total Outflow', v: '$2.98', f: <span>6 month period</span>, dot: '#f24800', w: 127, cls: 'border-l border-[#232323]' },
    { l: 'Avg Monthly Burn', v: '$497k', f: <span>Stable vs prev period</span>, w: 128, cls: 'border-l border-[#232323]' },
    { l: 'Net Change', v: '+$40k', f: <span><b className="font-medium text-success">+33.2%</b> vs prev period</span>, w: 126, cls: 'rounded-r-[6px] border-l border-[#232323]' },
  ]
  return (
    <Box x={328} y={255} w={644} h={438} delay={0.5} className="overflow-hidden">
      {/* header */}
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
        <Title>Inflow vs Outflow</Title>
        <div className="flex items-center gap-1 rounded-[11px] bg-white/[0.02] p-1">
          {RANGES.map((r) => (
            <span key={r} className={`flex h-8 items-center justify-center rounded-[8px] p-2 text-[14px] ${r === '6 months' ? 'bg-white/[0.07] font-medium text-white' : 'text-[#cfcfcf]'}`}>{r}</span>
          ))}
        </div>
      </div>

      {/* axes */}
      <div className="absolute left-4 top-[83.6px] flex h-[213px] w-[56px] flex-col justify-between px-1 text-[14px] text-white/80">
        {Y_AXIS.map((t) => <span key={t} className="leading-[normal]">{t}</span>)}
      </div>
      <div className="absolute left-[79.8px] top-[309.5px] flex h-[17.5px] w-[544px] justify-between px-1 text-[14px] text-white/80">
        {X_AXIS.map((t) => <span key={t} className="leading-[normal]">{t}</span>)}
      </div>

      {/* lines, drawn in this panel's own pixel space */}
      <svg className="absolute left-0 top-0 overflow-visible" width="644" height="438" viewBox="0 0 644 438" fill="none">
        <defs>
          <linearGradient id="ov-out" x1="0" y1="100" x2="0" y2="288" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f24800" stopOpacity="0.45" /><stop offset="1" stopColor="#f24800" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ov-in" x1="0" y1="95" x2="0" y2="288" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00c896" stopOpacity="0.36" /><stop offset="1" stopColor="#00c896" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path d={ptsArea(OVERVIEW_OUT, OVERVIEW_BASE)} fill="url(#ov-out)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={view} transition={{ delay: 1.6, duration: 1.2 }} />
        <motion.path d={ptsArea(OVERVIEW_IN, OVERVIEW_BASE)} fill="url(#ov-in)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={view} transition={{ delay: 1.8, duration: 1.2 }} />
        <motion.path d={ptsPath(OVERVIEW_OUT)} stroke="#f24800" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view} transition={{ delay: 0.8, duration: 2, ease: 'easeInOut' }} />
        <motion.path d={ptsPath(OVERVIEW_IN)} stroke="#00c896" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={view} transition={{ delay: 1, duration: 2, ease: 'easeInOut' }} />
        {/* selected month */}
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={view} transition={{ delay: 2.8, duration: 0.6 }}>
          <line x1="404" x2="404" y1="92" y2="288" stroke="white" strokeOpacity="0.4" strokeDasharray="3 4" />
          <circle cx="404" cy="148" r="4" fill="#f24800" stroke="#fff" strokeWidth="1.5" />
          <circle cx="404" cy="245" r="4" fill="#00c896" stroke="#fff" strokeWidth="1.5" />
          <motion.circle cx="404" cy="148" r="4" fill="none" stroke="#f24800" strokeWidth="1.2" animate={{ r: [4, 11], opacity: [0.7, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }} />
          <motion.circle cx="404" cy="245" r="4" fill="none" stroke="#00c896" strokeWidth="1.2" animate={{ r: [4, 11], opacity: [0.7, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 1 }} />
        </motion.g>
      </svg>

      {/* tooltip */}
      <motion.div
        className="absolute left-[225px] top-[76px] flex w-[165px] flex-col gap-1 rounded-[6px] bg-[#171717] p-2 shadow-[0_6px_3.3px_rgba(0,0,0,0.29)]"
        initial={{ opacity: 0, y: 8, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={view} transition={{ delay: 3, duration: 0.5, ease }}
      >
        <p className="text-[10px] font-medium text-[rgba(149,149,156,0.57)]">April 2026.</p>
        <div className="h-px bg-white/10" />
        <div className="flex flex-col gap-[5px] text-[12px] text-white/80">
          <div className="flex items-center gap-2"><Ring c="#00c896" />$360k</div>
          <div className="flex items-center gap-[9px]"><Ring c="#f24800" />$745k</div>
        </div>
        <div className="h-px bg-white/10" />
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-medium text-[rgba(149,149,156,0.57)]">Net this month</p>
          <p className="text-[12px] text-danger">-$385k</p>
        </div>
      </motion.div>

      {/* legend + stats */}
      <div className="absolute left-4 top-[347px] flex items-center gap-3">
        <div className="flex flex-col justify-center gap-3 text-[12px] font-medium text-white/80">
          <div className="flex items-center gap-2 p-1"><LegendLine c="#00c896" />Inflow</div>
          <div className="flex items-center gap-2 p-1"><LegendLine c="#f24800" />Outflow</div>
        </div>
        <div className="flex items-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              className={`flex h-[75px] flex-col gap-1 bg-[#171717] p-2 ${s.cls}`}
              style={{ width: s.w }}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ delay: 1.3 + i * 0.08, duration: 0.5, ease }}
            >
              <div className="flex items-center gap-2 whitespace-nowrap text-[10px] font-medium text-[rgba(149,149,156,0.57)]">
                {s.dot && <Ring c={s.dot} />}{s.l}
              </div>
              <p className="whitespace-nowrap font-['Segoe_UI',Inter,sans-serif] text-[20px] font-semibold leading-[normal] text-white/80">{s.v}</p>
              <div className="whitespace-nowrap text-[10px] font-medium text-[rgba(149,149,156,0.57)]">{s.f}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Box>
  )
}

/* ---------- v2 building blocks (design system: Badge, Chain tag, Signer stack, Button) ---------- */

type Tone = 'success' | 'warning' | 'info' | 'neutral' | 'danger' | 'violet'
const TONE: Record<Tone, { bg: string; fg: string; dot: string }> = {
  success: { bg: '#0c2a22', fg: '#00c896', dot: dotSuccess },
  warning: { bg: '#33250c', fg: '#f5a623', dot: dotWarning },
  info: { bg: '#16223a', fg: '#74a0f3', dot: dotInfo },
  neutral: { bg: '#272727', fg: '#95959c', dot: dotNeutral },
  danger: { bg: '#331414', fg: '#ff4d4d', dot: dotDanger },
  violet: { bg: '#261d36', fg: '#cba7f5', dot: dotViolet },
}

function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  const t = TONE[tone]
  return (
    <span className="inline-flex shrink-0 items-center gap-[6px] whitespace-nowrap rounded-full px-2 py-[2px] text-[12px] font-medium leading-[1.4]" style={{ background: t.bg, color: t.fg }}>
      <img alt="" src={t.dot} width={6} height={6} className="block size-[6px]" />
      {children}
    </span>
  )
}

const LOGO: Record<Chain, { src: string; round: boolean }> = {
  eth: { src: logoEthereum, round: true },
  sol: { src: logoSolana, round: false },
  arb: { src: logoArbitrum, round: false },
  pol: { src: logoPolygon, round: true },
  base: { src: logoBase, round: true },
}
const TICKER: Record<Chain, string> = { eth: 'ETH', sol: 'SOL', arb: 'ARB', pol: 'POL', base: 'BASE' }

function ChainLogo({ chain, size = 18 }: { chain: Chain; size?: number }) {
  const l = LOGO[chain]
  return (
    <span className={`relative inline-block shrink-0 overflow-hidden ${l.round ? 'rounded-full' : ''}`} style={{ width: size, height: size }}>
      <img alt="" src={l.src} className="absolute inset-0 block size-full max-w-none" />
    </span>
  )
}

/** Chain identifier: real logo + ticker (or full name). */
function ChainTag({ chain, label }: { chain: Chain; label?: string }) {
  return (
    <span className="flex items-center gap-[6px]">
      <ChainLogo chain={chain} />
      <span className="whitespace-nowrap text-[13px] font-medium leading-[1.5] text-[#cfcfcf]" aria-label={CHAIN_LABEL[chain]}>{label ?? TICKER[chain]}</span>
    </span>
  )
}

const SIGNER_IMGS = [signer1, signer2, signer3]

/** Signature progress: signed avatars full opacity, pending ones dimmed. */
function SignerStack({ signed, total }: { signed: number; total: number }) {
  const done = signed === total
  return (
    <span className="flex items-center gap-2">
      <span className="isolate flex items-center">
        {SIGNER_IMGS.slice(0, total).map((src, k) => (
          <img
            key={src} alt="" src={src}
            className={`relative size-6 shrink-0 rounded-full border-[1.5px] border-[#171717] object-cover ${k < total - 1 ? 'mr-[-6px]' : ''} ${k < signed ? '' : 'opacity-35'}`}
            style={{ zIndex: 3 - k }}
          />
        ))}
      </span>
      <span className={`whitespace-nowrap text-[13px] font-medium leading-[1.5] ${done ? 'text-success' : 'text-[#cfcfcf]'}`}>{signed}/{total}</span>
    </span>
  )
}

type BtnKind = 'primary' | 'secondary' | 'ghost'
const BTN: Record<BtnKind, string> = {
  primary: 'bg-brand text-white shadow-[0_2px_5px_rgba(242,71,0,0.28),inset_0_1px_0_rgba(255,255,255,0.2)]',
  secondary: 'border border-[#303030] bg-[#272727] text-white',
  ghost: 'border border-[#232323] text-[#cfcfcf]',
}
function SmallButton({ kind = 'ghost', icon, children }: { kind?: BtnKind; icon?: string; children: ReactNode }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-[6px] px-[10px] py-1 text-[12px] font-medium leading-[1.4] ${BTN[kind]}`}>
      {icon && <img alt="" src={icon} width={16} height={16} className="block size-4" />}
      {children}
    </span>
  )
}

function PanelHeader({ title, sub, right }: { title: string; sub: string; right?: ReactNode }) {
  return (
    <div className="flex w-full shrink-0 items-center justify-between">
      <div className="flex flex-col gap-[2px] whitespace-nowrap leading-[1.4]">
        <p className="text-[20px] font-semibold tracking-[-0.1px] text-white">{title}</p>
        <p className="text-[12px] font-medium text-[#727279]">{sub}</p>
      </div>
      {right}
    </div>
  )
}

const muted = 'text-[12px] font-medium leading-[1.4] text-[#727279]'
const mono = "font-['JetBrains_Mono',ui-monospace,SFMono-Regular,Menlo,monospace] text-[11px] leading-[1.4] text-[#95959c]"

/* ---------- chain allocation ---------- */

const ALLOC: { chain: Chain; value: string; pct: string; seg: number; fill: number; color: string; warn?: boolean }[] = [
  { chain: 'eth', value: '$1.84M', pct: '38.2%', seg: 122, fill: 86, color: '#627eea', warn: true },
  { chain: 'sol', value: '$960K', pct: '19.9%', seg: 64, fill: 45, color: '#14f195' },
  { chain: 'arb', value: '$820K', pct: '17.0%', seg: 54, fill: 38, color: '#28a0f0' },
  { chain: 'pol', value: '$640K', pct: '13.3%', seg: 43, fill: 30, color: '#8247e5' },
  { chain: 'base', value: '$560K', pct: '11.6%', seg: 37, fill: 26, color: '#0052ff' },
]

function ChainAllocation() {
  return (
    <Box x={994} y={255} w={414} h={438} delay={0.6} className="flex flex-col items-start gap-[18px] overflow-hidden p-4">
      <PanelHeader title="Chain Allocation" sub="5 chains · 5 wallets" right={<Badge tone="success">Live</Badge>} />
      <div className="flex flex-col gap-[2px] whitespace-nowrap">
        <p className={muted}>Total value</p>
        <p className="text-[24px] font-semibold leading-[1.3] tracking-[-0.36px] text-white">
          <CountUp to={4820000} duration={1.8} format={(n) => `$${Math.round(n).toLocaleString('en-US')}`} />
        </p>
      </div>
      <div className="flex w-full items-center gap-[3px]">
        {ALLOC.map((a, i) => (
          <motion.span
            key={a.chain} className="h-2 shrink-0 origin-left rounded-[2px]" style={{ width: a.seg, background: a.color }}
            initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={view} transition={{ delay: 0.9 + i * 0.08, duration: 0.6, ease }}
          />
        ))}
      </div>
      <div className="flex w-full flex-col gap-[14px]">
        {ALLOC.map((a, i) => (
          <motion.div
            key={a.chain} className="flex w-full items-center gap-3"
            initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ delay: 1 + i * 0.09, duration: 0.5, ease }}
          >
            <span className="w-[104px] shrink-0"><ChainTag chain={a.chain} label={CHAIN_LABEL[a.chain]} /></span>
            <span className="relative h-1 min-w-px flex-1 overflow-hidden rounded-[2px] bg-[#272727]">
              <motion.span
                className="absolute left-0 top-0 h-1 rounded-[2px]" style={{ background: a.color }}
                initial={{ width: 0 }} whileInView={{ width: a.fill }} viewport={view} transition={{ delay: 1.2 + i * 0.1, duration: 1, ease }}
              />
            </span>
            <span className="w-14 shrink-0 text-right text-[13px] font-medium leading-[1.5] text-white">{a.value}</span>
            <span className={`w-11 shrink-0 text-right text-[13px] leading-[1.5] ${a.warn ? 'font-medium text-warning' : 'text-[#727279]'}`}>{a.pct}</span>
          </motion.div>
        ))}
      </div>
      <div className="min-h-px flex-1" />
      <div className="flex w-full items-center gap-2 rounded-[8px] bg-[#33250c] px-3 py-[10px]">
        <img alt="" src={iconAlert} width={16} height={16} className="block size-4 shrink-0" />
        <p className="min-w-px flex-1 text-[12px] font-medium leading-[1.4] text-warning">ETH is 1.8 pts below the 40% per-chain limit</p>
      </div>
    </Box>
  )
}

/* ---------- approval queue ---------- */

type QueueRow = {
  chain: Chain; title: string; sub: string; to: string; signed: number; total: number; amount: string
  status: { tone: Tone; label: string }; action: 'sign' | 'open' | 'execute'; mine?: boolean
}
const QUEUE: QueueRow[] = [
  { chain: 'eth', title: 'Contributor payroll — May', sub: 'Ops Multisig · 3-of-5', to: '0x9c3d…2f4a', signed: 2, total: 3, amount: '$24,000', status: { tone: 'info', label: 'Needs your signature' }, action: 'sign', mine: true },
  { chain: 'sol', title: 'Gitcoin grant round 21', sub: 'Grants Multisig · 3-of-5', to: 'GtcN…4p2Q', signed: 1, total: 3, amount: '$8,500', status: { tone: 'warning', label: 'Awaiting 2 signers' }, action: 'open' },
  { chain: 'base', title: 'RPC & infrastructure', sub: 'Base Ops · 2-of-3', to: '0x51a0…7e2d', signed: 1, total: 2, amount: '$2,200', status: { tone: 'warning', label: 'Awaiting 1 signer' }, action: 'open' },
  { chain: 'pol', title: 'Liquidity top-up', sub: 'Polygon Liquidity · 2-of-3', to: '0x88c1…09ab', signed: 0, total: 2, amount: '$12,000', status: { tone: 'neutral', label: 'New' }, action: 'open' },
  { chain: 'eth', title: 'Security audit — Q2 review', sub: 'Ops Multisig · 3-of-5', to: '0x3f1c…a2b8', signed: 3, total: 3, amount: '$48,000', status: { tone: 'success', label: 'Ready to execute' }, action: 'execute' },
]

const QCELL = { chain: 'w-20', to: 'w-[130px]', sig: 'w-24', amount: 'w-[100px] justify-end', status: 'w-[172px]', action: 'w-20 justify-end' }
const cell = 'flex shrink-0 items-center overflow-hidden'

function ApprovalQueue() {
  return (
    <Box x={328} y={717} w={1080} h={517} delay={0.7} className="flex flex-col items-start gap-[14px] overflow-hidden p-4">
      <PanelHeader
        title="Approval Queue" sub="5 of 10 proposals awaiting signatures across 4 wallets"
        right={<div className="flex items-center gap-2"><SmallButton icon={iconFilter}>Filter</SmallButton><SmallButton>View all</SmallButton></div>}
      />
      <div className={`flex w-full shrink-0 items-center gap-5 rounded-[8px] bg-[#141414] px-3 py-2 ${muted}`}>
        <span className={`${cell} ${QCELL.chain}`}>Chain</span>
        <span className="flex min-w-px flex-1 items-center">Proposal</span>
        <span className={`${cell} ${QCELL.to}`}>Recipient</span>
        <span className={`${cell} ${QCELL.sig}`}>Signatures</span>
        <span className={`${cell} ${QCELL.amount}`}>Amount</span>
        <span className={`${cell} ${QCELL.status}`}>Status</span>
        <span className={`${cell} ${QCELL.action}`} />
      </div>
      {QUEUE.map((r, i) => (
        <motion.div
          key={r.title}
          className={`flex w-full shrink-0 items-center gap-5 p-3 ${r.mine ? 'rounded-[8px] bg-[#16223a]' : 'border-b border-[#232323]'}`}
          initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ delay: 1.1 + i * 0.1, duration: 0.55, ease }}
        >
          <span className={`${cell} ${QCELL.chain}`}><ChainTag chain={r.chain} /></span>
          <span className="flex min-w-px flex-1 flex-col items-start gap-[2px] overflow-hidden whitespace-nowrap font-medium">
            <span className="text-[13px] leading-[1.5] text-white">{r.title}</span>
            <span className="text-[12px] leading-[1.4] text-[#727279]">{r.sub}</span>
          </span>
          <span className={`${cell} ${QCELL.to} gap-[6px]`}>
            <span className={`whitespace-nowrap ${mono}`}>{r.to}</span>
            <img alt="" src={iconCopy} width={12} height={12} className="block size-3" />
          </span>
          <span className={`${cell} ${QCELL.sig}`}><SignerStack signed={r.signed} total={r.total} /></span>
          <span className={`${cell} ${QCELL.amount}`}>
            <span className="flex flex-col items-end whitespace-nowrap font-medium">
              <span className="text-[13px] leading-[1.5] text-white">{r.amount}</span>
              <span className="text-[11px] leading-[1.3] text-[#727279]">USDC</span>
            </span>
          </span>
          <span className={`${cell} ${QCELL.status}`}><Badge tone={r.status.tone}>{r.status.label}</Badge></span>
          <span className={`${cell} ${QCELL.action}`}>
            {r.action === 'sign' && <SmallButton kind="primary" icon={iconSign}>Sign</SmallButton>}
            {r.action === 'execute' && <SmallButton kind="secondary">Execute</SmallButton>}
            {r.action === 'open' && <img alt="" src={iconArrowRight} width={18} height={18} className="block size-[18px]" />}
          </span>
        </motion.div>
      ))}
    </Box>
  )
}

/* ---------- recent activity ---------- */

type Kind = 'out' | 'in' | 'sig'
const KIND: Record<Kind, { bg: string; icon: string }> = {
  out: { bg: '#272727', icon: iconArrowUpRight },
  in: { bg: '#0c2a22', icon: iconArrowDownLeft },
  sig: { bg: '#261d36', icon: iconSignature },
}
const ACTIVITY: { kind: Kind; title: string; wallet: string; chain: Chain; amount: string; tone: 'out' | 'in' | 'plain'; status: { tone: Tone; label: string }; time: string }[] = [
  { kind: 'out', title: 'USDC transfer', wallet: 'Base Ops', chain: 'base', amount: '−$12,000', tone: 'out', status: { tone: 'success', label: 'Confirmed' }, time: '2 min ago' },
  { kind: 'in', title: 'ETH received', wallet: 'Ops Multisig', chain: 'eth', amount: '+$44,200', tone: 'in', status: { tone: 'success', label: 'Confirmed' }, time: '18 min ago' },
  { kind: 'sig', title: 'Multisig threshold met', wallet: 'Grants Multisig', chain: 'sol', amount: '3/3 signed', tone: 'plain', status: { tone: 'violet', label: 'Signed' }, time: '1 h ago' },
  { kind: 'out', title: 'DAI payroll', wallet: 'Ops Multisig', chain: 'eth', amount: '−$28,000', tone: 'out', status: { tone: 'success', label: 'Confirmed' }, time: '3 h ago' },
  { kind: 'out', title: 'Bridge fee', wallet: 'Polygon Liquidity', chain: 'pol', amount: '−$42', tone: 'out', status: { tone: 'danger', label: 'Failed' }, time: 'Yesterday' },
]
const AMOUNT_TONE = { out: 'text-danger', in: 'text-success', plain: 'text-[#cfcfcf]' } as const

function RecentActivity() {
  return (
    <Box x={328} y={1252} w={637} h={497} delay={0.8} className="flex flex-col items-start gap-[14px] overflow-hidden p-4">
      <PanelHeader title="Recent Activity" sub="Last 24 hours · synced 42s ago" right={<SmallButton>View ledger</SmallButton>} />
      <div className={`flex w-full shrink-0 items-center gap-3 rounded-[8px] bg-[#141414] px-3 py-2 ${muted}`}>
        <span className="flex min-w-px flex-1 items-center">Transaction</span>
        <span className={`${cell} w-[76px]`}>Chain</span>
        <span className={`${cell} w-[92px] justify-end`}>Amount</span>
        <span className={`${cell} w-[100px]`}>Status</span>
        <span className={`${cell} w-[70px] justify-end`}>Time</span>
      </div>
      {ACTIVITY.map((r, i) => (
        <motion.div
          key={r.title}
          className="flex w-full shrink-0 items-center gap-3 border-b border-[#232323] px-3 py-[11px]"
          initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ delay: 1.3 + i * 0.1, duration: 0.55, ease }}
        >
          <span className="flex min-w-px flex-1 items-center gap-[10px] overflow-hidden">
            <span className="flex size-[30px] shrink-0 items-center justify-center rounded-[8px]" style={{ background: KIND[r.kind].bg }}>
              <img alt="" src={KIND[r.kind].icon} width={16} height={16} className="block size-4" />
            </span>
            <span className="flex flex-col items-start gap-px whitespace-nowrap font-medium">
              <span className="text-[13px] leading-[1.5] text-white">{r.title}</span>
              <span className="text-[12px] leading-[1.4] text-[#727279]">{r.wallet}</span>
            </span>
          </span>
          <span className={`${cell} w-[76px]`}><ChainTag chain={r.chain} /></span>
          <span className={`${cell} w-[92px] justify-end whitespace-nowrap text-[13px] font-medium leading-[1.5] ${AMOUNT_TONE[r.tone]}`}>{r.amount}</span>
          <span className={`${cell} w-[100px]`}><Badge tone={r.status.tone}>{r.status.label}</Badge></span>
          <span className={`${cell} w-[70px] justify-end whitespace-nowrap ${muted}`}>{r.time}</span>
        </motion.div>
      ))}
    </Box>
  )
}

/* ---------- risk alerts ---------- */

const ALERTS: { level: string; color: string; time: string; title: string; body: string; actions?: [ReactNode, ReactNode] }[] = [
  {
    level: 'Critical', color: '#ff4d4d', time: '2 min ago', title: 'ETH concentration at 38.2%',
    body: 'Ops Multisig is 1.8 pts from the 40% policy limit. Two queued inflows would breach it.',
    actions: [<SmallButton key="a" kind="primary">Rebalance</SmallButton>, <SmallButton key="b">Dismiss</SmallButton>],
  },
  {
    level: 'Warning', color: '#f5a623', time: '1 h ago', title: 'Unusual outflow — Grants Multisig',
    body: '$18,000 USDC left in a 2-hour window, 4× the 30-day average.',
    actions: [<SmallButton key="a" kind="secondary">Review</SmallButton>, <SmallButton key="b">Snooze</SmallButton>],
  },
  {
    level: 'Watching', color: '#74a0f3', time: '3 h ago', title: 'Polygon gas at 4× baseline',
    body: 'Non-urgent POL transactions are queued until fees normalise.',
  },
]

function RiskAlerts() {
  return (
    <Box x={989} y={1252} w={419} h={497} delay={0.9} className="flex flex-col items-start gap-3 overflow-hidden p-4">
      <PanelHeader title="Risk Alerts" sub="2 active · 1 watching" right={<Badge tone="danger">2 active</Badge>} />
      {ALERTS.map((a, i) => (
        <motion.div
          key={a.title}
          className="flex w-full shrink-0 items-start gap-3 rounded-[10px] border border-[#232323] bg-[#141414] px-[14px] py-3"
          initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ delay: 1.2 + i * 0.15, duration: 0.6, ease }}
        >
          <span className="w-[3px] shrink-0 self-stretch rounded-[2px]" style={{ background: a.color }} />
          <div className="flex min-w-px flex-1 flex-col items-start gap-[6px]">
            <div className="flex w-full items-center justify-between whitespace-nowrap text-[11px] leading-[1.3]">
              <span className="font-semibold uppercase tracking-[0.66px]" style={{ color: a.color }}>{a.level}</span>
              <span className="font-medium text-[#727279]">{a.time}</span>
            </div>
            <p className="whitespace-nowrap text-[13px] font-medium leading-[1.5] text-white">{a.title}</p>
            <p className="text-[12px] font-medium leading-[1.4] text-[#95959c]">{a.body}</p>
            {a.actions && <div className="flex items-center gap-2">{a.actions}</div>}
          </div>
        </motion.div>
      ))}
    </Box>
  )
}

/* ---------- the dashboard ---------- */

export function Dashboard({ links = false }: { links?: boolean }) {
  return (
    <div
      className="relative overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#161616] font-sans"
      style={{ width: DASHBOARD_SIZE.width, height: DASHBOARD_SIZE.height }}
    >
      <Sidebar links={links} />
      <TopBar />
      <KpiSection />
      <ChartPanel />
      <ChainAllocation />
      <ApprovalQueue />
      <RecentActivity />
      <RiskAlerts />
    </div>
  )
}
