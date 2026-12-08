import AppShell from '@/components/app-shell';
import { LeadManager } from '@/components/lead-manager';
export default function LeadsPage(){return <AppShell><div className="mb-7"><div className="text-sm text-violet-300">Your workspace</div><h1 className="mt-2 text-3xl font-semibold tracking-tight">Leads</h1><p className="mt-2 text-sm text-slate-400">Manage enquiries and keep their details in one place.</p></div><LeadManager/></AppShell>}
