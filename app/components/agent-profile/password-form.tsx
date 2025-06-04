"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp, Save, X, Eye, EyeOff } from "lucide-react"
import styles from "./profile-forms.module.css"

interface PasswordFormProps {
  isActive: boolean
  onToggle: () => void
}

export default function PasswordForm({ isActive, onToggle }: PasswordFormProps) {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.newPassword !== formData.confirmPassword) {
      setError("New passwords do not match")
      return
    }

    if (formData.newPassword.length < 8) {
      setError("Password must be at least 8 characters long")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/agent/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
        }),
      })

      if (response.ok) {
        setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" })
        setIsEditing(false)
      } else {
        const data = await response.json()
        setError(data.message || "Failed to update password")
      }
    } catch (error) {
      setError("An error occurred while updating password")
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" })
    setError("")
    setIsEditing(false)
  }

  const togglePasswordVisibility = (field: "current" | "new" | "confirm") => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }))
  }

  return (
    <div className={styles.formSection}>
      <div className={styles.sectionHeader} onClick={onToggle}>
        <h3 className={styles.sectionTitle}>Change Password</h3>
        {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>

      {isActive && (
        <div className={styles.sectionContent}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.errorMessage}>{error}</div>}

            <div className={styles.formGroup}>
              <label className={styles.label}>Current Password *</label>
              <div className={styles.passwordInput}>
                <input
                  type={showPasswords.current ? "text" : "password"}
                  value={formData.currentPassword}
                  onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                  disabled={!isEditing}
                  required
                  className={styles.input}
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("current")}
                  className={styles.passwordToggle}
                  disabled={!isEditing}
                >
                  {showPasswords.current ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>New Password *</label>
              <div className={styles.passwordInput}>
                <input
                  type={showPasswords.new ? "text" : "password"}
                  value={formData.newPassword}
                  onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                  disabled={!isEditing}
                  required
                  minLength={8}
                  className={styles.input}
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("new")}
                  className={styles.passwordToggle}
                  disabled={!isEditing}
                >
                  {showPasswords.new ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <small className={styles.helpText}>Password must be at least 8 characters long</small>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Confirm New Password *</label>
              <div className={styles.passwordInput}>
                <input
                  type={showPasswords.confirm ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  disabled={!isEditing}
                  required
                  className={styles.input}
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("confirm")}
                  className={styles.passwordToggle}
                  disabled={!isEditing}
                >
                  {showPasswords.confirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className={styles.formActions}>
              {!isEditing ? (
                <button type="button" onClick={() => setIsEditing(true)} className={styles.editButton}>
                  Change Password
                </button>
              ) : (
                <div className={styles.actionButtons}>
                  <button type="submit" disabled={loading} className={styles.saveButton}>
                    <Save size={16} />
                    {loading ? "Updating..." : "Update Password"}
                  </button>
                  <button type="button" onClick={handleCancel} className={styles.cancelButton}>
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
