import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { HelpCircle, Book, Mail } from 'lucide-react'

const faqs = [
  { q: 'How do I publish a decision?', a: 'Go to Decision Log → New decision. Fill in the multi-step form, add options and cost deltas, set audience, then Publish.' },
  { q: 'Can clients request changes?', a: 'Yes. Clients can approve or request changes from the decision card. You’ll get a notification and can publish a new version.' },
  { q: 'Where are audit logs?', a: 'Every decision has a version history and audit log in the detail view. Admins can view firm-wide audit logs in Admin.' },
]

export function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 animate-fade-in p-4">
      <div className="text-center">
        <HelpCircle className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 text-h1 font-bold text-foreground">Help</h1>
        <p className="mt-2 text-muted-foreground">FAQs, guides, and support</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>FAQs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i}>
              <p className="font-medium text-foreground">{faq.q}</p>
              <p className="mt-1 text-sm text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Guides</CardTitle>
          <CardDescription>Getting started and workflows</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 text-sm">
            <Book className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Release notes and walkthroughs available in-app.</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Contact support</CardTitle>
          <CardDescription>Submit a ticket</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Subject" />
          <textarea
            className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            placeholder="Describe your issue..."
          />
          <Button>
            <Mail className="mr-2 h-4 w-4" />
            Send
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
