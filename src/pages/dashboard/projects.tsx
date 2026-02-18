import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import type { Project } from '@/types'

const mockProjects: Project[] = [
  { id: '1', name: 'Riverside Residence', status: 'active', phase: 'Schematic Design', progress: 45, pendingApprovals: 2 },
  { id: '2', name: 'Downtown Office Fit-out', status: 'active', phase: 'Design Development', progress: 70, pendingApprovals: 0 },
  { id: '3', name: 'Lake House', status: 'on_hold', phase: 'Concept', progress: 20, pendingApprovals: 1 },
]

export function ProjectsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-h1 font-bold text-foreground">Projects</h1>
          <p className="mt-1 text-muted-foreground">Manage project timeline and phases</p>
        </div>
        <Button asChild>
          <Link to="/dashboard/projects/new">
            <Plus className="h-4 w-4" />
            New project
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Input placeholder="Search projects..." className="max-w-sm" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left font-medium text-foreground">Project</th>
                  <th className="pb-3 text-left font-medium text-foreground">Phase</th>
                  <th className="pb-3 text-left font-medium text-foreground">Progress</th>
                  <th className="pb-3 text-left font-medium text-foreground">Pending</th>
                  <th className="pb-3 text-right font-medium text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockProjects.map((project) => (
                  <tr key={project.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-4">
                      <Link to={`/dashboard/projects/${project.id}`} className="font-medium text-foreground hover:underline">
                        {project.name}
                      </Link>
                    </td>
                    <td className="py-4 text-muted-foreground">{project.phase}</td>
                    <td className="py-4">
                      <div className="h-2 w-32 rounded-full bg-muted">
                        <div
                          className="h-2 rounded-full bg-primary"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </td>
                    <td className="py-4">
                      {project.pendingApprovals > 0 ? (
                        <Badge variant="accent">{project.pendingApprovals}</Badge>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="py-4 text-right">
                      <Button variant="tertiary" size="sm" asChild>
                        <Link to={`/dashboard/projects/${project.id}`}>Open</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
