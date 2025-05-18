import ActivityTracker from "@/app/components/activity-tracker/activity-tracker"

export const metadata = {
  title: "Activity Tracking - MrZenn Bot Dashboard",
  description: "Monitor user conversations with the WhatsApp bot",
}

export default function ActivityPage() {
  return (
    <div className="container">
      <ActivityTracker />
    </div>
  )
}
