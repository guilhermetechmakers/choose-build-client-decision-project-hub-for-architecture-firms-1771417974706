import { Link } from 'react-router-dom'
import { ArrowRight, Check, FileCheck, MessageSquare, LayoutTemplate } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex h-14 max-w-content-wide items-center justify-between px-4 md:px-6">
          <span className="text-lg font-semibold text-foreground">Choose & Build</span>
          <nav className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Log in
            </Link>
            <Button asChild>
              <Link to="/signup">Get started</Link>
            </Button>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-muted/40 to-background px-4 py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 to-transparent" />
        <div className="relative mx-auto max-w-content text-center">
          <h1 className="text-hero font-bold tracking-tight text-foreground md:text-5xl">
            One source of truth for{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              client decisions
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Centralize project management and client approvals from kickoff to handover. 
            Structured decision cards, audit-ready records, and contextual messaging—built for architecture firms.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" asChild className="min-h-[48px] px-8">
              <Link to="/signup">
                Start free trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link to="/dashboard">View demo</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <h2 className="text-center text-h1 font-semibold text-foreground">How it works</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Publish decision cards with options, cost impacts, and recommendations. Clients approve or request changes—every action is timestamped for audit.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: FileCheck, title: 'Decision Log', desc: 'Structured cards with options, PDFs, and cost deltas' },
              { icon: MessageSquare, title: 'Contextual threads', desc: 'Conversations tied to decisions and files' },
              { icon: LayoutTemplate, title: 'Templates', desc: 'Reusable project and decision workflows' },
              { icon: Check, title: 'Audit trail', desc: 'Immutable versions and timestamped approvals' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="animate-fade-in-up rounded-lg border border-border bg-card p-6 shadow-card"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-h3 font-medium text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content">
          <h2 className="text-center text-h1 font-semibold text-foreground">Pricing</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            Simple per-seat or per-project pricing. Start with a free trial.
          </p>
          <div className="mt-12 flex justify-center">
            <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-card">
              <h3 className="text-h2 font-semibold text-foreground">Professional</h3>
              <p className="mt-2 text-3xl font-bold text-foreground">Custom</p>
              <p className="text-sm text-muted-foreground">Per seat or per active project</p>
              <ul className="mt-6 space-y-3">
                {['Unlimited projects', 'Decision Log & approvals', 'Templates & reporting', 'Support'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-success" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="mt-8 w-full" size="lg" asChild>
                <Link to="/signup">Contact sales</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-content text-center">
          <h2 className="text-h1 font-semibold text-foreground">Ready to reduce scope creep?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join architecture firms using Choose & Build for clearer decisions and audit-ready delivery.
          </p>
          <Button size="lg" className="mt-8 min-h-[48px] px-8" asChild>
            <Link to="/signup">Get started</Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border px-4 py-8">
        <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 md:flex-row">
          <span className="text-sm text-muted-foreground">© Choose & Build</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
            <Link to="/help" className="text-sm text-muted-foreground hover:text-foreground">Help</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
