import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function CreateDecisionPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="tertiary" size="icon" asChild>
          <Link to="/dashboard/decisions">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-h1 font-bold text-foreground">Create decision</h1>
          <p className="text-muted-foreground">Publish a new decision card</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Step 1 — Info</CardTitle>
          <CardDescription>Title and description for the decision</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" placeholder="e.g. Kitchen finish options" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="desc">Description</Label>
            <Input id="desc" placeholder="Brief context for the client" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Step 2 — Options</CardTitle>
          <CardDescription>Add options with images, cost deltas, and recommendation</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Option uploader and cost fields go here.</p>
          <Button variant="secondary" className="mt-4">Add option</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Audience & publish</CardTitle>
          <CardDescription>Set approvers and schedule</CardDescription>
        </CardHeader>
        <CardContent>
          <Button>Save draft</Button>
          <Button variant="secondary" className="ml-2">Preview</Button>
          <Button className="ml-2">Publish</Button>
        </CardContent>
      </Card>
    </div>
  )
}
