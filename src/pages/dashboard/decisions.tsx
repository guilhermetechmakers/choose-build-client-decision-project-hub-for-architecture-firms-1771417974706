import { Link } from 'react-router-dom'
import { Plus, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import type { Decision } from '@/types'

const mockDecisions: Decision[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Kitchen finish options',
    description: 'Select counter and cabinet finish',
    status: 'pending',
    options: [],
    version: 1,
    publishedAt: '2025-02-15T10:00:00Z',
  },
  {
    id: '2',
    projectId: '1',
    title: 'Exterior cladding',
    description: 'Material and color selection',
    status: 'approved',
    options: [],
    version: 2,
    approvedAt: '2025-02-10T14:00:00Z',
  },
]

const statusVariant: Record<Decision['status'], 'default' | 'secondary' | 'accent' | 'success' | 'warning'> = {
  draft: 'secondary',
  pending: 'accent',
  approved: 'success',
  changes_requested: 'warning',
}

export function DecisionsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-h1 font-bold text-foreground">Decision Log</h1>
          <p className="mt-1 text-muted-foreground">Review and manage decision cards</p>
        </div>
        <Button asChild>
          <Link to="/dashboard/decisions/new">
            <Plus className="h-4 w-4" />
            New decision
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Input placeholder="Search decisions..." className="max-w-sm" />
            <Button variant="secondary" size="sm">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockDecisions.map((decision) => (
              <Link
                key={decision.id}
                to={`/dashboard/decisions/${decision.id}`}
                className="flex items-center gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
              >
                <div className="h-16 w-20 shrink-0 rounded-md bg-muted" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-foreground">{decision.title}</p>
                  {decision.description && (
                    <p className="text-sm text-muted-foreground truncate">{decision.description}</p>
                  )}
                  <p className="mt-1 text-xs text-muted-foreground">
                    v{decision.version} · {decision.publishedAt ? new Date(decision.publishedAt).toLocaleDateString() : '—'}
                  </p>
                </div>
                <Badge variant={statusVariant[decision.status]}>{decision.status}</Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
