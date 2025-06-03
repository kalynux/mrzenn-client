"use client"

import { useState, useEffect } from "react"
// import PlanManagement from "@/components/activation/plan-management"
import styles from "./activation.module.css"
import PlanManagement from "@/app/components/activation/plan-management"

// Mock data - in real app, this would come from API
const mockUserPlan = {
  planId: {
    _id: "plan_001",
    plan_name: "Zenn-Pro",
    conversation_limit: 1000,
    price: 29.99,
  },
  plan_name: "Zenn-Pro",
  balance: 150.75,
  conversations_consume: 245,
  status: "ACTIVE",
  start_date: new Date("2024-01-01"),
  end_date: new Date("2024-12-31"),
  availability: true,
  last_charged: new Date("2024-01-01"),
}

export default function ActivationPage() {


  return (
      <div className="container">
        <PlanManagement />
      </div>
    ) 
}
