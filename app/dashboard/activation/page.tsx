import PlanManagement from "@/app/components/activation/plan-management"

export const metadata = {
  title: "Plans - MrZenn Bot Dashboard",
  description: "Manage your plans",
}

export default function ActivationPage() {

  return (
      <div className="container">
        <PlanManagement />
      </div>
    ) 
}
