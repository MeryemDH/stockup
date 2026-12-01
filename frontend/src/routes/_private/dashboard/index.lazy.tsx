import { createLazyFileRoute } from '@tanstack/react-router';

const Dashboard = () => <div>Dashboard</div>;

export const Route = createLazyFileRoute('/_private/dashboard/')({
  component: Dashboard
});
