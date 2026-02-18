import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Check, MessageSquare } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Decision, DecisionOption } from '@/types'

const mockDecision: Decision = {
  id: '1',
  projectId: '1',
  title: 'Kitchen finish options',
  description: 'Select counter and cabinet finish for the main kitchen.',
  status: 'pending',
  version: 1,
  publishedAt: '2025-02-15T10:00:00Z',
  options: [
    { id: 'o1', title: 'Option A', description: 'Quartz counter, white cabinets', costDelta: 0, recommended: true },
    { id: 'o2', title: 'Option B', description: 'Granite counter, wood cabinets', costDelta: 5000, recommended: false },
  ],
}

export function DecisionDetailPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="tertiary" size="icon" asChild>
          <Link to="/dashboard/decisions">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-h1 font-bold text-foreground">{mockDecision.title}</h1>
          <p className="text-muted-foreground">Version {mockDecision.version}</p>
        </div>
        <Badge variant="accent" className="ml-auto">{mockDecision.status}</Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
              <CardDescription>{mockDecision.description}</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {mockDecision.options.map((opt: DecisionOption) => (
                  <div
                    key={opt.id}
                    className="rounded-lg border border-border p-4"
                  >
                    <div className="mb-3 h-24 rounded-md bg-muted" />
                    <p className="font-medium text-foreground">{opt.title}</p>
                    {opt.description && (
                      <p className="text-sm text-muted-foreground">{opt.description}</p>
                    )}
                    {opt.costDelta !== undefined && (
                      <p className="mt-2 text-sm">
                        {opt.costDelta === 0 ? (
                          <span className="text-success">No cost change</span>
                        ) : (
                          <span>+${opt.costDelta.toLocaleString()}</span>
                        )}
                      </p>
                    )}
                    {opt.recommended && (
                      <Badge variant="success" className="mt-2">
                        <Check className="mr-1 h-3 w-3" />
                        Recommended
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Approval</CardTitle>
              <CardDescription>Approve or request changes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full">Approve</Button>
              <Button variant="secondary" className="w-full">Request change</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Version history</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                v1 published {mockDecision.publishedAt ? new Date(mockDecision.publishedAt).toLocaleString() : '—'}
              </p>
            </CardContent>
          </Card>
          <Button variant="secondary" className="w-full" asChild>
            <Link to={`/dashboard/decisions/${id}/messages`}>
              <MessageSquare className="mr-2 h-4 w-4" />
              View thread
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
