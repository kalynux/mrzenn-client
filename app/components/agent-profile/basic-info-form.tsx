"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp, Save, X } from "lucide-react"
import styles from "./profile-forms.module.css"

interface BasicInfoData {
  name: string
  email: string
  language: "en" | "fr"
  agent_code: string
}

interface BasicInfoFormProps {
  data: BasicInfoData
  onUpdate: (updates: Partial<BasicInfoData>) => void
  isActive: boolean
  onToggle: () => void
}

export default function BasicInfoForm({ data, onUpdate, isActive, onToggle }: BasicInfoFormProps) {
  const [formData, setFormData] = useState(data)
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/agent/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ basicInfo: formData }),
      })

      if (response.ok) {
        onUpdate(formData)
        setIsEditing(false)
      }
    } catch (error) {
      console.error("Error updating basic info:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData(data)
    setIsEditing(false)
  }

  return (
    <div className={styles.formSection}>
      <div className={styles.sectionHeader} onClick={onToggle}>
        <h3 className={styles.sectionTitle}>Basic Information</h3>
        {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>

      {isActive && (
        <div className={styles.sectionContent}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!isEditing}
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Language *</label>
                <select
                  value={formData.language}
                  onChange={(e) => setFormData({ ...formData, language: e.target.value as "en" | "fr" })}
                  disabled={!isEditing}
                  required
                  className={styles.select}
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Agent Code</label>
                <input
                  type="text"
                  value={formData.agent_code}
                  disabled
                  className={`${styles.input} ${styles.disabled}`}
                />
                <small className={styles.helpText}>Agent code cannot be changed</small>
              </div>
            </div>

            <div className={styles.formActions}>
              {!isEditing ? (
                <button type="button" onClick={() => setIsEditing(true)} className={styles.editButton}>
                  Edit Information
                </button>
              ) : (
                <div className={styles.actionButtons}>
                  <button type="submit" disabled={loading} className={styles.saveButton}>
                    <Save size={16} />
                    {loading ? "Saving..." : "Save Changes"}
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
