import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { MessageSquare } from 'lucide-react'
import type { MessageThread } from '@/types'

const mockThreads: MessageThread[] = [
  { id: '1', subject: 'Kitchen finish options', resourceType: 'decision', resourceId: '1', lastMessageAt: '2025-02-18T10:00:00Z', unreadCount: 1 },
  { id: '2', subject: 'Riverside — general', resourceType: 'task', resourceId: 't1', lastMessageAt: '2025-02-17T15:00:00Z', unreadCount: 0 },
]

export function MessagesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-h1 font-bold text-foreground">Messages</h1>
        <p className="mt-1 text-muted-foreground">Contextual threads tied to decisions and tasks</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <Input placeholder="Search threads..." />
          </CardHeader>
          <CardContent className="p-0">
            <ul>
              {mockThreads.map((thread) => (
                <li
                  key={thread.id}
                  className="flex items-center gap-3 border-b border-border px-4 py-3 hover:bg-muted/50"
                >
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground truncate">{thread.subject}</p>
                    <p className="text-xs text-muted-foreground">
                      {thread.resourceType} · {new Date(thread.lastMessageAt).toLocaleDateString()}
                    </p>
                  </div>
                  {thread.unreadCount > 0 && (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground">
                      {thread.unreadCount}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Select a thread</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Click a thread to view the conversation.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
