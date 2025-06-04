"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp, Save, X, Plus, Minus } from "lucide-react"
import styles from "./profile-forms.module.css"

interface ProfessionalInfoData {
  region: string[]
  bio: string
}

interface ProfessionalInfoFormProps {
  data: ProfessionalInfoData
  onUpdate: (updates: Partial<ProfessionalInfoData>) => void
  isActive: boolean
  onToggle: () => void
}

export default function ProfessionalInfoForm({ data, onUpdate, isActive, onToggle }: ProfessionalInfoFormProps) {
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
        body: JSON.stringify({ professionalInfo: formData }),
      })

      if (response.ok) {
        onUpdate(formData)
        setIsEditing(false)
      }
    } catch (error) {
      console.error("Error updating professional info:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData(data)
    setIsEditing(false)
  }

  const addRegion = () => {
    setFormData({ ...formData, region: [...formData.region, ""] })
  }

  const removeRegion = (index: number) => {
    const newRegions = formData.region.filter((_, i) => i !== index)
    setFormData({ ...formData, region: newRegions })
  }

  const updateRegion = (index: number, value: string) => {
    const newRegions = [...formData.region]
    newRegions[index] = value
    setFormData({ ...formData, region: newRegions })
  }

  return (
    <div className={styles.formSection}>
      <div className={styles.sectionHeader} onClick={onToggle}>
        <h3 className={styles.sectionTitle}>Professional Information</h3>
        {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>

      {isActive && (
        <div className={styles.sectionContent}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Service Regions *</label>
              {formData.region.map((region, index) => (
                <div key={index} className={styles.regionInput}>
                  <input
                    type="text"
                    value={region}
                    onChange={(e) => updateRegion(index, e.target.value)}
                    disabled={!isEditing}
                    required
                    className={styles.input}
                    placeholder="Enter region name"
                  />
                  {isEditing && formData.region.length > 1 && (
                    <button type="button" onClick={() => removeRegion(index)} className={styles.removeButton}>
                      <Minus size={16} />
                    </button>
                  )}
                </div>
              ))}
              {isEditing && (
                <button type="button" onClick={addRegion} className={styles.addButton}>
                  <Plus size={16} />
                  Add Region
                </button>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                disabled={!isEditing}
                rows={4}
                className={styles.textarea}
                placeholder="Tell us about yourself and your delivery experience..."
              />
            </div>

            <div className={styles.formActions}>
              {!isEditing ? (
                <button type="button" onClick={() => setIsEditing(true)} className={styles.editButton}>
                  Edit Professional Info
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
