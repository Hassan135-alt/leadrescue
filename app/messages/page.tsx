import AppShell from '@/components/app-shell';
import { MessageGenerator } from '@/components/message-generator';
export default function MessagesPage(){return <AppShell><div className="mb-7"><div className="text-sm text-violet-300">Local AI · drafts only</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">Message studio</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">Generate draft follow-ups with a model running on your own machine. Nothing is sent automatically; review and edit every message.</p></div><MessageGenerator/></AppShell>}
