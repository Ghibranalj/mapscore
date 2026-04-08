import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: () => (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold">Welcome to MapScore</h2>
      <p className="text-gray-600">
        This is the home page. Start building your app!
      </p>
    </div>
  ),
})
