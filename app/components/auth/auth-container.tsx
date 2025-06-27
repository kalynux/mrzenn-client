"use client"

import { useState } from "react"
import LoginForm from "./login-form"
import RegistrationForm from "./registration-form"
import styles from "./auth-container.module.css"
import { useLanguage } from "../language-provider"

export default function AuthContainer() {
   const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"login" | "register">("login")

  return (
    <div className={styles.authContainer}>
        <div className={styles.tabContainer}>
            <button
                className={`${styles.tab} ${activeTab === "login" ? styles.activeTab : ""}`}
                onClick={() => setActiveTab("login")}
            >
                {t('auth.login')}
            </button>
            <button
                className={`${styles.tab} ${activeTab === "register" ? styles.activeTab : ""}`}
                onClick={() => setActiveTab("register")}
            >
                {t('auth.register')}
            </button>
        </div>

        <div className={styles.formContainer}>
            {activeTab === "login" ? <LoginForm /> : <RegistrationForm />}
        </div>
    </div>
);

}
