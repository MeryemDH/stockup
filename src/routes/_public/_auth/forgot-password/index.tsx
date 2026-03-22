import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_public/_auth/forgot-password/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_public/forgot-password/"!</div>
}
