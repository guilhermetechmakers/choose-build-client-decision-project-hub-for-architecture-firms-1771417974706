import { Card, CardContent } from '@/components/ui/card'
import { Link } from 'react-router-dom'

interface LegalPageProps {
  title: string
  content: string
}

export function LegalPage({ title, content }: LegalPageProps) {
  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-fade-in p-4">
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h1 className="text-h1 font-bold text-foreground">{title}</h1>
        <div className="mt-6 text-foreground" dangerouslySetInnerHTML={{ __html: content }} />
      </div>
      <Card>
        <CardContent className="pt-6">
          <Link to="/" className="text-sm font-medium text-primary hover:underline">Back to home</Link>
        </CardContent>
      </Card>
    </div>
  )
}

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      content="<p>We collect and use your data to provide the Choose & Build service. We do not sell your data. For questions, contact us at privacy@chooseandbuild.example.com.</p>"
    />
  )
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      content="<p>By using Choose & Build you agree to these terms. Use the service responsibly and in compliance with applicable law.</p>"
    />
  )
}

export function CookiePage() {
  return (
    <LegalPage
      title="Cookie Policy"
      content="<p>We use essential cookies for authentication and preferences. Analytics cookies may be used with your consent.</p>"
    />
  )
}
