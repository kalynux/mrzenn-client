"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp, Save, X } from "lucide-react"
import styles from "./profile-forms.module.css"

interface ContactInfoData {
  primaryPhone: string
  whatsapp: string
  address: string
}

interface ContactInfoFormProps {
  data: ContactInfoData
  onUpdate: (updates: Partial<ContactInfoData>) => void
  isActive: boolean
  onToggle: () => void
}

export default function ContactInfoForm({ data, onUpdate, isActive, onToggle }: ContactInfoFormProps) {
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
        body: JSON.stringify({ contactInfo: formData }),
      })

      if (response.ok) {
        onUpdate(formData)
        setIsEditing(false)
      }
    } catch (error) {
      console.error("Error updating contact info:", error)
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
        <h3 className={styles.sectionTitle}>Contact Information</h3>
        {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>

      {isActive && (
        <div className={styles.sectionContent}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Primary Phone *</label>
                <input
                  type="tel"
                  value={formData.primaryPhone}
                  onChange={(e) => setFormData({ ...formData, primaryPhone: e.target.value })}
                  disabled={!isEditing}
                  required
                  className={styles.input}
                  placeholder="+1234567890"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>WhatsApp Number *</label>
                <input
                  type="tel"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  disabled={!isEditing}
                  required
                  className={styles.input}
                  placeholder="+1234567890"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Address *</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  disabled={!isEditing}
                  required
                  rows={3}
                  className={styles.textarea}
                  placeholder="Enter your full address"
                />
              </div>
            </div>

            <div className={styles.formActions}>
              {!isEditing ? (
                <button type="button" onClick={() => setIsEditing(true)} className={styles.editButton}>
                  Edit Contact Info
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
