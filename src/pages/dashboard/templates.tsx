import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { LayoutTemplate } from 'lucide-react'

const mockTemplates = [
  { id: '1', name: 'Residential — single family', description: 'Phases and decision set for single-family residential' },
  { id: '2', name: 'Commercial fit-out', description: 'Office and tenant improvement workflow' },
]

export function TemplatesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-h1 font-bold text-foreground">Templates</h1>
        <p className="mt-1 text-muted-foreground">Reusable project and decision templates</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Library</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {mockTemplates.map((t) => (
              <div
                key={t.id}
                className="flex gap-4 rounded-lg border border-border p-4 hover:bg-muted/50"
              >
                <LayoutTemplate className="h-10 w-10 shrink-0 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.description}</p>
                  <Button variant="secondary" size="sm" className="mt-2">Apply to project</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
