import { motion } from 'motion/react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Icon, I } from '../Dashboard'
import { ChainIcon } from '../ui/ChainIcon'
import { Avatar } from '../ui/Avatar'
import type { AvatarTone } from '../ui/Avatar'
import { Btn, Frame, IconCluster, In, P, Title, Div, ease } from './Frame'

const lab = 'text-[16px] font-medium text-[rgba(149,149,156,0.5)]'
const val = 'text-[16px] text-[rgba(207,207,207,0.48)]'
const Line = () => <div className="h-px w-full bg-[#232323]" />

function Row({ l, children, line = true }: { l: string; children: ReactNode; line?: boolean }) {
  return (
    <>
      <div className="flex items-center justify-between"><p className={lab}>{l}</p><div className="flex items-center gap-2">{children}</div></div>
      {line && <Line />}
    </>
  )
}

function Panel({ top, left, w = 528, delay = 0, children, className = '' }: { top?: number; left?: number; w?: number; delay?: number; children: ReactNode; className?: string }) {
  return <In delay={delay} className={`flex flex-col gap-6 overflow-hidden rounded-[12px] bg-[#1c1c1c] p-4 ${className}`} style={{ width: w, ...(top !== undefined ? { position: 'absolute', top, left } : {}) }}>{children}</In>
}

const STEPS = ['Payments', 'Wallet', 'Simulate', 'Review', 'Broadcast']

function Stepper({ step }: { step: number }) {
  return (
    <In className="absolute left-[328px] top-[88px] flex items-center rounded-[12px] bg-[#171717] p-3 drop-shadow-[0_8px_2.5px_rgba(0,0,0,0.2)]">
      {STEPS.map((s, i) => {
        const n = i + 1
        const done = n < step, cur = n === step
        return (
          <div key={s} className="flex items-center">
            <div className="flex items-center gap-1">
              {done ? <motion.span key={`d${step}`} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} className="text-success"><Icon d={P.check} size={24} /></motion.span>
                : <span className={`flex size-6 items-center justify-center rounded-full text-[14px] font-medium text-white ${cur ? 'bg-brand' : 'bg-[#49494c]'}`}>{n}</span>}
              <span className={`text-[16px] font-medium ${done ? 'text-success' : cur ? 'text-[#49494c]' : 'text-[rgba(149,149,156,0.4)]'}`} style={cur ? { color: '#727279' } : undefined}>{s}</span>
            </div>
            {i < 4 && <span className={`mx-[10px] h-0 w-[42px] border-t-2 border-dotted ${n < step ? 'border-success' : 'border-[#49494c]'}`} />}
          </div>
        )
      })}
    </In>
  )
}

const ROUTE: { n: string; t: AvatarTone }[] = [
  { n: 'Margaret Ayo', t: 'pink' }, { n: 'Jennie Lopez', t: 'sand' }, { n: 'Thomas Edburg', t: 'cocoa' }, { n: 'Thomas Edburg', t: 'cocoa' },
]

function Spinner() {
  return <motion.span className="inline-flex text-[#727279]" animate={{ rotate: 360 }} transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}><Icon d={P.loader} size={20} /></motion.span>
}

const SIM: [string, string, string?][] = [
  ['Amount', '24,000 USDC'], ['Gas estimate', '$4.2 (0.0018 Ethereum)', '#818181'], ['Nonce', '847', '#818181'], ['Projected balance', '$4.2 (0.0018 Ethereum)', '#818181'],
]

export function PaymentsPage() {
  const [step, setStep] = useState(3)
  return (
    <Frame active="Payments" height={1400} crumbs={['Main', 'Payments', 'New payment proposal']} right={<><IconCluster /><Div /><Btn tone="brand">Save draft</Btn></>}>
      <Stepper step={step} />

      <In delay={0.1} className="absolute left-[328px] top-[160px] flex w-[1080px] items-center justify-between rounded-[12px] border-2 border-[rgba(51,51,51,0.26)] bg-[#151515] p-3">
        <div className="flex items-start gap-3"><Icon d={I.info} size={18} className="text-[#787878]" /><p className="text-[16px] text-[#787878]">Simulation checks help you validate this transaction before requesting approvals</p></div>
        <Btn tone="ghost" className="h-8 gap-[10px] text-[14px] font-normal text-[#cfcfcf]"><Icon d={I.info} size={18} />Why simulate?</Btn>
      </In>

      {/* left column */}
      <Panel top={240} left={328} delay={0.15}>
        <div className="flex items-center justify-between"><Title>Payment Details</Title><Icon d={P.pencil} size={24} className="text-[#727279]" /></div>
        <div className="flex flex-col gap-4">
          <Line />
          <Row l="Description"><span className={val}>Contributor Payroll-April 2026</span></Row>
          <Row l="Category"><span className={val}>Payroll</span></Row>
          <Row l="Recipient Address"><span className={val}>0x4a2fc9dA81B....6D8b891</span><Icon d={P.copy} size={19} className="text-[#727279]" /></Row>
          <Row l="Amount"><UsdcDot /><span className="text-[16px] text-[#727279]">24,000 USDC</span></Row>
          <Row l="Chain"><ChainIcon chain="eth" size={24} /><span className="text-[16px] text-[#818181]">Ethereum</span></Row>
          <Row l="Wallet" line={false}><span className={val}>Ops Multisig 3-of-5</span><Icon d={P.pencil} size={19} className="text-[#727279]" /></Row>
        </div>
      </Panel>

      <Panel top={644} left={328} delay={0.25}>
        <Title>Transaction Simulation</Title>
        <div className="flex items-center gap-1 text-success">
          <motion.span initial={{ scale: 0, rotate: -90 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', delay: 0.5, stiffness: 300, damping: 14 }}><Icon d={P.check} size={24} /></motion.span>
          <p className="text-[16px] font-medium">Simulation complete (no critical issues found)</p>
        </div>
        <div className="flex flex-col gap-4 rounded-[12px] bg-[#151515] px-3 py-5">
          <Row l="From wallet"><span className="text-[16px] font-medium text-[rgba(207,207,207,0.48)]">Ops Multisig . 0x4a2fc...6D8b9</span><Icon d={P.copy} size={19} className="text-[#727279]" /></Row>
          <Row l="To address"><span className="text-[16px] font-medium text-[rgba(207,207,207,0.48)]">Ox4A2f...b891</span><Icon d={P.copy} size={19} className="text-[#727279]" /></Row>
          {SIM.map(([l, v, c]) => <Row key={l} l={l}><span className="text-[16px]" style={{ color: c ?? '#727279' }}>{v}</span></Row>)}
          <Row l="Policy check"><span className="text-[16px] font-medium text-success">Within spend limits</span></Row>
          <Row l="Destination risk" line={false}><span className="text-[16px] font-medium text-success">Address verified (No flags)</span></Row>
        </div>
        <div className="relative flex items-center gap-6 overflow-hidden rounded-[12px] border-2 border-[#232323] bg-[#1c1c1c] p-3">
          <span className="absolute -left-[6px] -top-[2px] h-16 w-[18px] bg-[#f5a623] opacity-60 blur-[40px]" />
          <div className="relative flex items-start gap-3"><Icon d={I.info} size={18} className="shrink-0 text-warning" /><p className="w-[434px] text-[14px] font-medium leading-5 text-warning">This transaction will bring Ethereum wallet share to 37.7%, approaching the 40% concentration policy limit</p></div>
        </div>
      </Panel>

      {/* right column */}
      <Panel top={240} left={880} delay={0.2}>
        <div className="flex items-center justify-between"><Title>Approval Routing</Title><p className="text-[16px] font-medium text-[rgba(207,207,207,0.48)]">Ops-multisig 3-of-5</p></div>
        <div className="flex flex-col gap-4">
          <Line />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2"><Avatar name="Daniel Gbesimowo" tone="lavender" size={28} /><p className="text-[16px] font-medium text-[rgba(207,207,207,0.48)]">Daniel Gbesimowo</p></div>
            <div className="flex items-center gap-2"><p className="text-[12px] font-medium text-warning">{step > 3 ? 'Signed' : 'Will auto-sign'}</p><motion.span className="text-success" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.9 }}><Icon d={P.check} size={20} /></motion.span></div>
          </div>
          {ROUTE.map((p, i) => (
            <div key={i} className="flex flex-col gap-4">
              <Line />
              <div className={`flex items-center justify-between transition-opacity duration-500 ${step > 3 && i === 0 ? 'opacity-100' : 'opacity-30'}`}>
                <div className="flex items-center gap-2"><Avatar name={p.n} tone={p.t} size={28} /><p className={`${i > 1 ? 'text-[14px]' : 'text-[16px]'} font-medium text-[rgba(207,207,207,0.48)]`}>{p.n}</p></div>
                <Spinner />
              </div>
            </div>
          ))}
          <Line />
        </div>
        <div className="flex flex-col gap-2 text-[14px] text-[rgba(207,207,207,0.48)]"><p>You will be counted as the first signer upon submission.</p><p>2 more signatures required to execute.</p></div>
      </Panel>

      <Panel top={694} left={880} delay={0.3}>
        <Title>Wallet Snapshot</Title>
        <Snap />
      </Panel>
      <Panel top={1017} left={880} delay={0.35} className="h-[259px] justify-center">
        <Title>Proposal Activity</Title>
        <Snap compact />
      </Panel>

      <In delay={0.2} className="absolute left-[328px] top-[1300px] flex w-[1078px] items-center justify-between rounded-[12px] bg-[#1c1c1c] p-6">
        <Btn>Discard proposal</Btn>
        <div className="flex items-center gap-4">
          <Btn>Save draft</Btn>
          <Btn tone="brand" onClick={() => setStep((s) => (s === 3 ? 4 : 3))}>{step === 3 ? 'Submit for approval' : 'Undo submission'}</Btn>
        </div>
      </In>
    </Frame>
  )
}

function Snap({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <div className="flex flex-col gap-4">
        <Line />
        <Row l="Current balance"><span className="text-[16px] font-medium text-success">$1,840,000</span></Row>
        <Row l="This transaction"><span className="text-[16px] text-danger">-$24,204.20</span></Row>
        <Row l="Projected balance"><span className="text-[16px] text-[#f5a623]">$1,815,796</span></Row>
      </div>
      {!compact && <div className="flex flex-col gap-2 text-[14px] text-[rgba(207,207,207,0.48)]"><p>Balance will update on-chain after execution</p><p>These are simulation figures.</p></div>}
    </>
  )
}

function UsdcDot() {
  return <svg width="24" height="24" viewBox="0 0 32 32" aria-label="USDC"><circle cx="16" cy="16" r="16" fill="#2775ca" /><circle cx="16" cy="16" r="8.5" fill="none" stroke="#fff" strokeWidth="2" /><path d="M18.5 13.2c-.4-1-1.3-1.4-2.5-1.4-1.3 0-2.3.6-2.3 1.7 0 2.3 5 1 5 3.3 0 1.1-1 1.8-2.6 1.8-1.200 0-2.200-.5-2.600-1.600M16 10.500v1.300M16 19.800v1.300" stroke="#fff" strokeWidth="1.500" fill="none" strokeLinecap="round" /></svg>
}
void ease
