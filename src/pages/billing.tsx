import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function BillingPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 animate-fade-in p-4">
      <div>
        <h1 className="text-h1 font-bold text-foreground">Billing</h1>
        <p className="mt-1 text-muted-foreground">Subscription and payment</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current plan</CardTitle>
          <CardDescription>Professional — Custom pricing</CardDescription>
        </CardHeader>
        <CardContent>
          <Button>Manage subscription</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoice history</CardTitle>
          <CardDescription>Download past invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No invoices yet.</p>
        </CardContent>
      </Card>
    </div>
  )
}
