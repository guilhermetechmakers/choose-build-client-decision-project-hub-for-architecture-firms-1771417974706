import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, Plus } from 'lucide-react'

const mockMeetings = [
  { id: '1', title: 'Riverside design review', date: '2025-02-20T14:00:00Z' },
  { id: '2', title: 'Lake House kickoff', date: '2025-02-22T10:00:00Z' },
]

export function MeetingsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-h1 font-bold text-foreground">Meetings & Agendas</h1>
          <p className="mt-1 text-muted-foreground">Schedule meetings and capture agendas and minutes</p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          New meeting
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {mockMeetings.map((m) => (
              <li
                key={m.id}
                className="flex items-center gap-4 rounded-lg border border-border p-4"
              >
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">{m.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(m.date).toLocaleString()}
                  </p>
                </div>
                <Button variant="secondary" size="sm">Agenda</Button>
                <Button variant="tertiary" size="sm">Notes</Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
