import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Icon, I } from '../Dashboard'
import { ChainIcon, CHAIN_LABEL } from '../ui/ChainIcon'
import type { Chain } from '../ui/ChainIcon'
import { Avatar } from '../ui/Avatar'
import type { AvatarTone } from '../ui/Avatar'
import { Btn, Frame, IconCluster, In, P, Title, Div, ease } from './Frame'

type Kind = 'Hot' | 'Cold' | 'Governance'
type Wallet = { name: string; m: string; kind: Kind; tag: string; addr: string; amount: string; chain: Chain; status: 'Active' | 'Read only'; signers: string; link: string; people: AvatarTone[] }

const KIND = {
  Hot: { c: '#ffa716', tint: 'rgba(255,167,22,0.16)' },
  Cold: { c: '#31bdff', tint: 'rgba(46,118,254,0.22)' },
  Governance: { c: '#6943ff', tint: 'rgba(105,67,255,0.22)' },
} as const

const WALLETS: Wallet[] = [
  { name: 'Ops Multisig', m: '3-of-5', kind: 'Hot', tag: 'HOT', addr: '0x4a2fc9dA81B0...8b91', amount: '$1,840,000', chain: 'eth', status: 'Active', signers: '3/5', link: 'View transactions', people: ['pink', 'sand', 'slate'] },
  { name: 'Cold Reserve', m: '3-of-5', kind: 'Cold', tag: 'COLD', addr: '0x7c9dA4F2e81C0...3e42', amount: '$2,200,000', chain: 'arb', status: 'Read only', signers: '3/5', link: 'View history', people: ['lavender', 'slate', 'cocoa'] },
  { name: 'Grants Multisig', m: '3-of-5', kind: 'Governance', tag: 'GOV', addr: '7xkXtgft28BC10b...gASU', amount: '$640,000', chain: 'sol', status: 'Active', signers: '2/3', link: 'View transactions', people: ['sand', 'pink'] },
  { name: 'Base Ops Wallet', m: '2-of-3', kind: 'Hot', tag: 'HOT', addr: '0x9f2Bd8cA71E0...c4f1', amount: '$820,000', chain: 'base', status: 'Active', signers: '2/3', link: 'View transactions', people: ['slate', 'pink'] },
  { name: 'Polygon Liquidity', m: '2-of-3', kind: 'Hot', tag: 'HOT', addr: '0x2e8Af1bC93D0...8d3e', amount: '$560,000', chain: 'pol', status: 'Active', signers: '2/3', link: 'View transactions', people: ['cocoa', 'lavender'] },
]

const KINDS: Kind[] = ['Hot', 'Cold', 'Governance']
const CHAINS: { c: Chain; l: string }[] = [{ c: 'eth', l: 'ETH' }, { c: 'sol', l: 'SOL' }, { c: 'arb', l: 'ARB' }, { c: 'pol', l: 'POL' }, { c: 'base', l: 'BAS' }]
type F = 'All' | Kind | 'Multisig' | Chain

function Chip({ on, onClick, dot, children }: { on: boolean; onClick: () => void; dot?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="relative flex h-8 items-center gap-2 rounded-[8px] px-3 text-[14px] outline-none">
      {on && <motion.span layoutId="chip" className="absolute inset-0 rounded-[8px] bg-white/[0.07]" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
      {dot && <span className="relative size-2 rounded-full" style={{ background: dot }} />}
      <span className={`relative whitespace-nowrap ${on ? 'font-medium text-white' : 'text-[#cfcfcf] hover:text-white'}`}>{children}</span>
    </button>
  )
}

const Line = () => <div className="h-px w-full bg-[#232323]" />

function Card({ w, i }: { w: Wallet; i: number }) {
  const k = KIND[w.kind]
  const active = w.status === 'Active'
  return (
    <motion.div
      layout initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.55, ease, delay: i * 0.06 }} whileHover={{ y: -3 }}
      className="relative flex w-[344px] flex-col gap-4 overflow-hidden rounded-[12px] border border-[#232323] bg-white/[0.01] px-4 py-5"
    >
      <span className="absolute left-px top-5 h-[62px] w-1 rounded-t-[4px]" style={{ background: k.c }} />
      <div className="flex flex-col gap-2 pl-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[20px] font-medium leading-[normal] text-[#95959c]">{w.name}</p>
          <span className="flex items-center gap-2 rounded-[54px] px-2 py-1 text-[14px]" style={{ background: k.tint }}>
            <span className="text-[rgba(207,207,207,0.9)]">{w.m}</span><span className="font-medium" style={{ color: k.c }}>{w.tag}</span>
          </span>
        </div>
        <span className="flex w-fit items-center gap-2 rounded-[54px] bg-[#272727] px-2 py-1 text-[14px] text-[rgba(207,207,207,0.48)]">{w.addr}<Icon d={P.copy} size={14} /></span>
      </div>
      <Line />
      <div className="flex flex-col gap-1">
        <p className="text-[16px] font-medium text-[#727279]">Amount:</p>
        <p className="font-['Segoe_UI','Inter',sans-serif] text-[24px] font-semibold text-white/80">{w.amount}</p>
      </div>
      <Line />
      <div className="flex flex-col gap-3 text-[16px]">
        <div className="flex items-center justify-between"><span className="font-medium text-[#727279]">Chain:</span><span className="flex items-center gap-2 text-[#cfcfcf]"><ChainIcon chain={w.chain} size={24} />{CHAIN_LABEL[w.chain]}</span></div>
        <div className="flex items-center justify-between"><span className="font-medium text-[#727279]">Status:</span>
          <span className={`rounded-[54px] px-2 py-1 text-[12px] ${active ? 'bg-[rgba(0,254,190,0.12)] text-success' : 'bg-[#272727] text-[#cfcfcf]'}`}>{w.status}</span></div>
        <div className="flex items-center justify-between"><span className="font-medium text-[#727279]">{w.signers} signers:</span>
          <span className="flex items-center pr-[9px]">{w.people.map((t, n) => <span key={n} className="-mr-[9px]"><Avatar name={`Signer ${n + 1}`} tone={t} size={20} ring /></span>)}</span></div>
      </div>
      <Line />
      <a href="#/payments" className="group flex items-center gap-1 text-[16px] text-[#727279] transition-colors hover:text-white">{w.link}<Icon d={P.arrowR} size={20} className="transition-transform group-hover:translate-x-1" /></a>
    </motion.div>
  )
}

function Connect({ i }: { i: number }) {
  return (
    <motion.button type="button" layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.55, ease, delay: i * 0.06 }} whileHover={{ y: -3 }}
      className="flex h-[361px] w-[344px] flex-col items-center justify-center gap-4 rounded-[12px] border-2 border-dashed border-[#232323] bg-[#1c1c1c] p-4">
      <motion.span className="rounded-full bg-brand p-1 text-white" animate={{ boxShadow: ['0 0 0 0 rgba(242,72,0,0.5)', '0 0 0 12px rgba(242,72,0,0)'] }} transition={{ duration: 2, repeat: Infinity }}><Icon d={I.plus} size={20} /></motion.span>
      <span className="flex flex-col items-center gap-2">
        <span className="text-[20px] font-medium text-[#95959c]">Connect A Wallet</span>
        <span className="w-[210px] text-center text-[14px] font-semibold text-[rgba(149,149,156,0.52)]">Ethereum, Solana, Base, Arbitrum, Polygon supported.</span>
      </span>
    </motion.button>
  )
}

const BOOK_COLS = '110px 191px 163px 107px 134px 113px 117px 113px'
const BOOK: { c: Chain; l: string; label: string; addr: string; type: string; by: string; sent: string; used: string; st: 'Verified' | 'Unverified' | 'Flagged' }[] = [
  { c: 'eth', l: 'ETH', label: 'Core Team Pay Roll', addr: '0x4a2f...8b91', type: 'EOA', by: 'Thomas', sent: '$212,000', used: '2 days ago', st: 'Verified' },
  { c: 'sol', l: 'SOL', label: 'Gitcoin Grants', addr: '7xKXtg...gASU', type: 'Program', by: 'Daniel', sent: '$96,000', used: '1 week ago', st: 'Verified' },
  { c: 'arb', l: 'ARB', label: 'Protocol Treasury', addr: '0x5b3f...9c93', type: 'Mutisig', by: 'Margaret', sent: '$64,200', used: '3 weeks ago', st: 'Unverified' },
  { c: 'base', l: 'BASE', label: 'Bug Bounty Fund', addr: '0x5b3f...9c93', type: 'EOA', by: 'Jennie', sent: '$48,500', used: '1 month ago', st: 'Flagged' },
]
const ST = { Verified: ['rgba(0,200,150,0.12)', '#00c896'], Unverified: ['rgba(245,166,35,0.14)', '#f5a623'], Flagged: ['rgba(255,77,77,0.12)', '#ff4d4d'] } as const

function AddressBook() {
  const heads = ['Chain', 'Label', 'Address', 'Type', 'Added by', 'Total sent', 'Last used', 'Status']
  return (
    <In delay={0.2} className="flex w-[1080px] flex-col gap-6 rounded-[12px] border border-[#232323] bg-white/[0.01] p-4">
      <div className="flex items-center justify-between">
        <Title>Address Book</Title>
        <Btn tone="brand"><Icon d={I.plus} size={20} />Add address</Btn>
      </div>
      <div>
        <div className="grid h-10 items-center rounded-[8px] bg-white/[0.05] text-[16px] font-medium text-[rgba(207,207,207,0.48)]" style={{ gridTemplateColumns: BOOK_COLS }}>
          {heads.map((h) => <span key={h} className="px-2">{h}</span>)}
        </div>
        {BOOK.map((r, i) => (
          <motion.div key={r.label} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease }}
            className="grid h-11 items-center border-b border-[rgba(103,99,99,0.1)] text-[14px] font-medium text-[rgba(207,207,207,0.48)] transition-colors hover:bg-white/[0.03]" style={{ gridTemplateColumns: BOOK_COLS }}>
            <span className="flex items-center gap-2 px-2"><ChainIcon chain={r.c} size={18} />{r.l}</span>
            <span className="px-2 text-[#cfcfcf]">{r.label}</span>
            <span className="px-2"><span className="rounded-full bg-[#272727] px-2 py-1">{r.addr}</span></span>
            <span className="px-2">{r.type}</span><span className="px-2">{r.by}</span><span className="px-2">{r.sent}</span><span className="px-2">{r.used}</span>
            <span className="px-2"><span className="rounded-full px-2 py-1" style={{ background: ST[r.st][0], color: ST[r.st][1] }}>{r.st}</span></span>
          </motion.div>
        ))}
      </div>
    </In>
  )
}

export function WalletsPage() {
  const [f, setF] = useState<F>('All')
  const list = WALLETS.filter((w) => f === 'All' || f === w.kind || f === w.chain || f === 'Multisig')
  return (
    <Frame
      active="Wallets" height={1180} crumbs={['Main', 'Wallets']}
      right={<>
        <IconCluster /><Div />
        <Btn>Import wallet</Btn><Btn tone="brand">Connect wallet</Btn>
      </>}
    >
      <div className="absolute left-[328px] top-[88px] flex w-[1080px] flex-col gap-5">
        <In className="flex items-center justify-between">
          <div className="flex w-[270px] items-center gap-3 rounded-[8px] bg-white/[0.03] px-2 py-3"><Icon d={I.search} size={20} className="text-[#727279]" /><span className="text-[16px] text-[#727279]">Search Wallets</span></div>
          <div className="flex items-center gap-1 rounded-[11px] bg-white/[0.02] p-1">
            <Chip on={f === 'All'} onClick={() => setF('All')}>All({WALLETS.length})</Chip>
            {KINDS.map((k) => <Chip key={k} on={f === k} onClick={() => setF(k)} dot={KIND[k].c}>{k}</Chip>)}
            <Chip on={f === 'Multisig'} onClick={() => setF('Multisig')}>Multisig</Chip>
            {CHAINS.map((c) => <Chip key={c.c} on={f === c.c} onClick={() => setF(c.c)}>{c.l}</Chip>)}
          </div>
        </In>
        <motion.div layout className="grid grid-cols-3 gap-x-4 gap-y-5">
          <AnimatePresence mode="popLayout">
            {list.map((w, i) => <Card key={w.name} w={w} i={i} />)}
            {f === 'All' && <Connect key="connect" i={list.length} />}
          </AnimatePresence>
        </motion.div>
        <AddressBook />
      </div>
    </Frame>
  )
}
