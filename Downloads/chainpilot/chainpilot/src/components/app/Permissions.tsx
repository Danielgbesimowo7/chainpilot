import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon } from '../Dashboard'
import { Avatar } from '../ui/Avatar'
import type { AvatarTone } from '../ui/Avatar'
import { Btn, Frame, IconCluster, In, P, Title, Div, ease } from './Frame'

type Role = 'Owner' | 'Admin' | 'Signer' | 'Analyst'
const ROLE = {
  Owner: { bg: 'rgba(0,200,150,0.22)', c: '#00c896', icon: P.crown },
  Admin: { bg: 'rgba(46,118,254,0.22)', c: '#0c95f2', icon: P.shieldUser },
  Signer: { bg: 'rgba(124,92,252,0.22)', c: '#7c5cfc', icon: P.crown },
  Analyst: { bg: 'rgba(46,118,254,0.22)', c: '#0c95f2', icon: 'M5 20V10M10 20V4M15 20v-7M20 20V8' },
} as const

const MEMBERS: { name: string; role: Role; mail: string; tone: AvatarTone; short?: string; you?: boolean }[] = [
  { name: 'Daniel Gbesimowo (You)', role: 'Owner', mail: 'danielg...7@gmail.com', tone: 'lavender', you: true },
  { name: 'Margaret Ayo', role: 'Admin', mail: 'marg123@gmail.com', tone: 'pink' },
  { name: 'Jennifer Lopez', role: 'Signer', mail: 'jennyy7@gmail.com', tone: 'sand' },
  { name: 'Thomas edburg', role: 'Analyst', mail: 'Tommm24@gmail.com', tone: 'cocoa' },
]

function Member({ m, i, revoked, onRevoke }: { m: (typeof MEMBERS)[number]; i: number; revoked: boolean; onRevoke: () => void }) {
  const r = ROLE[m.role]
  return (
    <In delay={0.1 + i * 0.08} className="w-[252px]">
      <motion.div whileHover={{ y: -3 }} className="flex h-[212px] flex-col gap-3 overflow-hidden rounded-[12px] border border-[#232323] bg-[#1c1c1c] p-4">
        <div className={`flex flex-col gap-3 transition-opacity duration-500 ${revoked ? 'opacity-40' : ''}`}>
          <div className="flex items-start justify-between">
            <Avatar name={m.name} tone={m.tone} size={40} />
            <span className="flex items-center gap-2 rounded-[54px] px-2 py-1 text-[14px] font-medium" style={{ background: r.bg, color: r.c }}><Icon d={r.icon} size={14} />{m.role}</span>
          </div>
          <p className="text-[16px] font-medium text-white">{m.name}</p>
          <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-[14px] text-[#727279]"><Icon d={P.mail} size={14} />{m.mail}</span><Icon d={P.copy} size={14} className="text-[#727279]" /></div>
        </div>
        <div className="h-px w-full bg-[#232323]" />
        {m.you ? (
          <div className="flex h-[30px] w-[220px] items-center justify-center rounded-[8px] border-2 border-[rgba(73,73,76,0.17)] bg-[#1e1e1e] text-[14px] font-medium text-[#49494c]">Cannot revoke access</div>
        ) : revoked ? (
          <div className="flex h-[30px] w-[220px] items-center justify-center rounded-[8px] border-2 border-[rgba(73,73,76,0.17)] bg-[#1e1e1e] text-[14px] font-medium text-[#727279]">Access revoked</div>
        ) : (
          <div className="flex flex-col gap-3">
            <button type="button" onClick={onRevoke} className="flex h-[30px] w-[220px] items-center justify-center gap-2 rounded-[8px] border-2 border-[rgba(170,206,255,0.11)] text-[14px] font-medium text-danger transition-colors hover:bg-danger/10"><Icon d={P.trash} size={16} />Revoke access</button>
            <p className="text-[10px] text-[#535359]">This will immediately remove their access</p>
          </div>
        )}
      </motion.div>
    </In>
  )
}

/* ---- matrix ---- */
type L = 'F' | 'L' | 'N'
const ROLES = ['Owner', 'Admin', 'Signer', 'Analyst', 'Read-only']
const GROUPS: { name: string; rows: [string, L[]][] }[] = [
  { name: 'Visibility', rows: [['View all balances', ['F', 'F', 'F', 'F', 'F']], ['View analytics', ['F', 'F', 'L', 'F', 'L']]] },
  { name: 'Payments', rows: [['Create payment proposal', ['F', 'F', 'L', 'N', 'N']], ['Sign transactions', ['F', 'L', 'F', 'N', 'N']], ['Export audit log', ['F', 'F', 'N', 'F', 'N']]] },
  { name: 'Administrations', rows: [['Connect wallets', ['F', 'F', 'N', 'N', 'N']], ['Set spend policies', ['F', 'F', 'N', 'N', 'N']], ['Manage team roles', ['F', 'L', 'N', 'N', 'N']], ['Emergency revoke', ['F', 'N', 'N', 'N', 'N']]] },
]
const COLS = '221px 161px 161px 160px 161px 161px'

function Ind({ s, delay }: { s: L; delay: number }) {
  const anim = { initial: { scale: 0 }, whileInView: { scale: 1 }, viewport: { once: true }, transition: { type: 'spring' as const, stiffness: 400, damping: 16, delay } }
  if (s === 'N') return <motion.span {...anim} className="h-[2px] w-3 rounded-full bg-[#636363]" />
  return <motion.span {...anim} className="size-2 rounded-full" style={{ background: s === 'F' ? '#00c896' : '#e8591a', boxShadow: s === 'F' ? '0 0 8px rgba(0,200,150,0.5)' : '0 0 8px rgba(232,89,26,0.5)' }} />
}

function Group({ g, gi }: { g: (typeof GROUPS)[number]; gi: number }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="flex flex-col gap-4">
      <button type="button" onClick={() => setOpen(!open)} className="flex items-center justify-between rounded-[12px] bg-[#232323] p-3 text-left text-[16px] font-medium text-[#cfcfcf] transition-colors hover:bg-[#292929]">
        {g.name}<motion.span animate={{ rotate: open ? 0 : -90 }}><Icon d={P.chev} size={24} className="text-[#cfcfcf]/70" /></motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
            {g.rows.map(([label, cells], ri) => (
              <div key={label} className="grid h-11 items-center border-b border-[rgba(103,99,99,0.1)] transition-colors hover:bg-white/[0.03]" style={{ gridTemplateColumns: COLS }}>
                <span className="px-2 text-[14px] font-medium text-[#cfcfcf]">{label}</span>
                {cells.map((c, ci) => <span key={ci} className="flex justify-center"><Ind s={c} delay={0.2 + gi * 0.1 + ri * 0.06 + ci * 0.05} /></span>)}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Legend({ children, dot }: { children: ReactNode; dot: ReactNode }) {
  return <span className="flex items-center gap-2 text-[16px] text-[#818181]">{dot}{children}</span>
}

function Matrix() {
  return (
    <In delay={0.3} className="absolute left-[328px] top-[324px] flex w-[1081px] flex-col gap-6 overflow-hidden rounded-[12px] bg-[#1c1c1c] p-4">
      <div className="flex items-center justify-between">
        <Title>Permisson Matrix</Title>
        <div className="flex items-center gap-6">
          <Legend dot={<span className="size-2 rounded-full bg-success" />}>Full</Legend>
          <Legend dot={<span className="size-2 rounded-full bg-[#e8591a]" />}>Limited</Legend>
          <Legend dot={<span className="h-[2px] w-3 rounded-full bg-[#636363]" />}>None</Legend>
        </div>
      </div>
      <div className="flex flex-col gap-4 rounded-[12px] bg-[#151515] px-3 py-5">
        <div className="grid h-10 items-center rounded-[8px] bg-white/[0.05] text-[16px] font-medium text-[rgba(207,207,207,0.48)]" style={{ gridTemplateColumns: COLS }}>
          <span className="px-2">Permisson</span>{ROLES.map((r) => <span key={r} className="text-center">{r}</span>)}
        </div>
        {GROUPS.map((g, gi) => <Group key={g.name} g={g} gi={gi} />)}
      </div>
    </In>
  )
}

/* ---- recent changes ---- */
type Entry = { dot: string; title: string; when: string; sub: string; diff?: [string, string, string, string]; fresh?: boolean }
const LOG: Entry[] = [
  { dot: '#31bdff', title: 'New member invited—sara@gmail.com', when: '2 days ago', sub: 'Invited as Analyst by Daniel G. • Invite pending member' },
  { dot: '#ffa716', title: 'Signer wallet scope changed—Jana R.', when: '3 days ago', sub: 'Modified by Daniel G. • Updated permissions', diff: ['Scope: all wallets.', 'Scope: Ops Multisig, Polygon Liquidity', '', ''] },
  { dot: '#00c896', title: 'Role Changed—Tom P.', when: '5 days ago', sub: 'Invited as Analyst by Daniel G. • Invite pending member', diff: ['Role: Read-only', 'Role: Analyst', '', ''] },
  { dot: '#ff4d4d', title: 'Access revoked—sara@gmail.com', when: '1 week ago', sub: 'Revoked by Daniel G. • Roe:signer, Reason: Left organisation' },
  { dot: '#31bdff', title: 'New member joined—Raj K.', when: '1 week ago', sub: 'Accepted invite • Assigned Read-only • raj.investor@gc' },
]

function Change({ e, i }: { e: Entry; i: number }) {
  return (
    <motion.div layout initial={{ opacity: 0, y: e.fresh ? -16 : 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, ease, delay: e.fresh ? 0 : i * 0.07 }}
      className="flex flex-col gap-2 rounded-[8px] bg-white/[0.07] p-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2"><span className="size-2 rounded-full" style={{ background: e.dot }} /><p className="text-[16px] font-medium text-white">{e.title}</p></div>
        <p className="text-[14px] font-medium text-[rgba(149,149,156,0.5)]">{e.when}</p>
      </div>
      <p className="text-[14px] font-medium text-[rgba(149,149,156,0.5)]">{e.sub}</p>
      {e.diff && (
        <div className="flex flex-col gap-2 rounded-[8px] bg-[#151515] p-2 text-[12px] font-medium">
          <p className="flex items-center gap-2 text-danger"><Icon d="M6 12h12" size={16} />{e.diff[0]}</p>
          <p className="flex items-center gap-2 text-success"><Icon d="M12 5v14M5 12h14" size={16} />{e.diff[1]}</p>
        </div>
      )}
    </motion.div>
  )
}

export function PermissionsPage() {
  const [revoked, setRevoked] = useState<string[]>([])
  const [log, setLog] = useState<Entry[]>(LOG)
  const revoke = (name: string, mail: string) => {
    setRevoked((r) => [...r, name])
    setLog((l) => [{ dot: '#ff4d4d', title: `Access revoked—${mail}`, when: 'Just now', sub: 'Revoked by Daniel G. • Manual revoke', fresh: true }, ...l])
  }
  return (
    <Frame
      active="Permissions" height={1844} crumbs={['Main', 'Team roles and permissions']} divBefore
      right={<><IconCluster /><Div /><Btn>Export access logs</Btn><Btn tone="brand"><Icon d={P.addTeam} size={20} />Invite member</Btn></>}
    >
      <div className="absolute left-[328px] top-[88px] flex gap-6">
        {MEMBERS.map((m, i) => <Member key={m.name} m={m} i={i} revoked={revoked.includes(m.name)} onRevoke={() => revoke(m.name, m.mail)} />)}
      </div>
      <Matrix />
      <In delay={0.2} className="absolute left-[328px] top-[1144px] flex w-[1080px] flex-col gap-6 rounded-[12px] bg-[#1c1c1c] p-4">
        <div className="flex items-center justify-between"><Title>Recent Access Changes</Title><Icon d={P.pencil} size={24} className="text-[#727279]" /></div>
        <motion.div layout className="flex flex-col gap-4">
          <AnimatePresence initial={false}>{log.slice(0, revoked.length + 5).map((e, i) => <Change key={e.title + e.when} e={e} i={i} />)}</AnimatePresence>
        </motion.div>
        <div className="flex items-center justify-between text-[16px] font-medium text-[#727279]">
          <span className="flex items-center gap-[7px]">View full audit log<Icon d={P.arrowR} size={20} /></span>
          <span>Showing {Math.min(log.length, 5 + revoked.length)} out of {25 + revoked.length} access events</span>
        </div>
      </In>
    </Frame>
  )
}
