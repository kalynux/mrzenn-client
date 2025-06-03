"use client"

import { useState } from "react"
import LoginForm from "./login-form"
import RegistrationForm from "./registration-form"
import styles from "./auth-container.module.css"

export default function AuthContainer() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login")

  return (
    <div className={styles.authContainer}>
      <div className={styles.tabContainer}>
        <button
          className={`${styles.tab} ${activeTab === "login" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
        <button
          className={`${styles.tab} ${activeTab === "register" ? styles.activeTab : ""}`}
          onClick={() => setActiveTab("register")}
        >
          Register
        </button>
      </div>

      <div className={styles.formContainer}>{activeTab === "login" ? <LoginForm /> : <RegistrationForm />}</div>
    </div>
  )
}
