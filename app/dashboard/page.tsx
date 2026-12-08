import AppShell from '@/components/app-shell';
import Link from 'next/link';
import { LeadsOverview } from '@/components/leads-overview';
export default function DashboardPage(){return <AppShell><div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><div className="text-sm text-violet-300">Your workspace</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">Overview</h1><p className="mt-2 text-sm text-slate-400">A live view of the leads you manage.</p></div><Link href="/leads" className="rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-semibold hover:bg-violet-400">＋ Add a lead</Link></div><LeadsOverview/></AppShell>}
