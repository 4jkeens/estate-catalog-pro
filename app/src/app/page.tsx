import Dashboard from "@/components/dashboard/Dashboard";
import Workspace from "@/components/layout/Workspace";

export default function Home() {
  return <Workspace dashboard={<Dashboard />} />;
}