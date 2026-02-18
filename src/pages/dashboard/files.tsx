import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Folder, Upload } from 'lucide-react'

const mockFolders = [
  { id: '1', name: 'Drawings', count: 12 },
  { id: '2', name: 'Specs', count: 5 },
  { id: '3', name: 'Photos', count: 24 },
]

export function FilesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-h1 font-bold text-foreground">Files & Drawings</h1>
          <p className="mt-1 text-muted-foreground">Manage project assets with versions and access control</p>
        </div>
        <Button>
          <Upload className="h-4 w-4" />
          Upload
        </Button>
      </div>

      <Card>
        <CardHeader>
          <Input placeholder="Search files..." className="max-w-sm" />
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {mockFolders.map((folder) => (
              <div
                key={folder.id}
                className="flex w-40 flex-col items-center rounded-lg border border-border p-4 hover:bg-muted/50"
              >
                <Folder className="h-10 w-10 text-muted-foreground" />
                <p className="mt-2 font-medium text-foreground">{folder.name}</p>
                <p className="text-xs text-muted-foreground">{folder.count} items</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Open a folder to view files. Link files to decisions and milestones from the file detail panel.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
