import { Link } from 'react-router-dom'
import { ClipboardList, FolderKanban, Calendar, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/types'

const mockProjects: Project[] = [
  { id: '1', name: 'Riverside Residence', status: 'active', phase: 'Schematic Design', progress: 45, pendingApprovals: 2 },
  { id: '2', name: 'Downtown Office Fit-out', status: 'active', phase: 'Design Development', progress: 70, pendingApprovals: 0 },
  { id: '3', name: 'Lake House', status: 'on_hold', phase: 'Concept', progress: 20, pendingApprovals: 1 },
]

export function DashboardOverview() {
  const pendingTotal = mockProjects.reduce((s, p) => s + p.pendingApprovals, 0)

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-h1 font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Overview of your projects and pending actions</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-accent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending approvals</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{pendingTotal}</p>
            <Button variant="tertiary" size="sm" className="mt-2 p-0 h-auto" asChild>
              <Link to="/dashboard/decisions">View decisions</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active projects</CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">{mockProjects.filter((p) => p.status === 'active').length}</p>
            <Button variant="tertiary" size="sm" className="mt-2 p-0 h-auto" asChild>
              <Link to="/dashboard/projects">View all</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming meetings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">3</p>
            <Button variant="tertiary" size="sm" className="mt-2 p-0 h-auto" asChild>
              <Link to="/dashboard/meetings">View calendar</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Quick action</CardTitle>
          </CardHeader>
          <CardContent>
            <Button className="w-full" asChild>
              <Link to="/dashboard/decisions/new">
                New decision
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Projects</CardTitle>
            <CardDescription>Recent projects and status</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {mockProjects.map((project) => (
                <li key={project.id}>
                  <Link
                    to={`/dashboard/projects/${project.id}`}
                    className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                  >
                    <div>
                      <p className="font-medium text-foreground">{project.name}</p>
                      <p className="text-sm text-muted-foreground">{project.phase}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {project.pendingApprovals > 0 && (
                        <Badge variant="accent">{project.pendingApprovals} pending</Badge>
                      )}
                      <Badge variant="secondary">{project.status}</Badge>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <Button variant="secondary" className="mt-4 w-full" asChild>
              <Link to="/dashboard/projects">View all projects</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity</CardTitle>
            <CardDescription>Recent activity across projects</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {[
                { text: 'Decision “Kitchen finish” approved on Riverside Residence', time: '2 hours ago' },
                { text: 'New comment on Downtown Office Fit-out', time: '5 hours ago' },
                { text: 'Meeting scheduled: Lake House review', time: '1 day ago' },
              ].map((item, i) => (
                <li key={i} className="flex gap-3 border-b border-border pb-4 last:border-0 last:pb-0">
                  <div className="h-2 w-2 shrink-0 rounded-full bg-primary mt-1.5" />
                  <div>
                    <p className="text-sm text-foreground">{item.text}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
