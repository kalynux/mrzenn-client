"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp, Save, X } from "lucide-react"
import styles from "./profile-forms.module.css"

interface SettingsData {
  isPublic: boolean
  isActive: boolean
}

interface SettingsFormProps {
  data: SettingsData
  onUpdate: (updates: Partial<SettingsData>) => void
  isActive: boolean
  onToggle: () => void
}

export default function SettingsForm({ data, onUpdate, isActive, onToggle }: SettingsFormProps) {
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
        body: JSON.stringify({ settings: formData }),
      })

      if (response.ok) {
        onUpdate(formData)
        setIsEditing(false)
      }
    } catch (error) {
      console.error("Error updating settings:", error)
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
        <h3 className={styles.sectionTitle}>Account Settings</h3>
        {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>

      {isActive && (
        <div className={styles.sectionContent}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.settingsGrid}>
              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingTitle}>Public Profile</h4>
                  <p className={styles.settingDescription}>
                    Make your profile visible to customers when they search for delivery agents
                  </p>
                </div>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={formData.isPublic}
                    onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                    disabled={!isEditing}
                  />
                  <span className={styles.toggleSlider}></span>
                </label>
              </div>

              <div className={styles.settingItem}>
                <div className={styles.settingInfo}>
                  <h4 className={styles.settingTitle}>Active Status</h4>
                  <p className={styles.settingDescription}>
                    Enable this to receive new delivery requests and appear in search results
                  </p>
                </div>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    disabled={!isEditing}
                  />
                  <span className={styles.toggleSlider}></span>
                </label>
              </div>
            </div>

            <div className={styles.formActions}>
              {!isEditing ? (
                <button type="button" onClick={() => setIsEditing(true)} className={styles.editButton}>
                  Edit Settings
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
