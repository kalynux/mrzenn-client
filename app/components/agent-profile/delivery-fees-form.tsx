"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, ChevronUp, Save, X } from "lucide-react"
import styles from "./profile-forms.module.css"

interface DeliveryFeesData {
  delivery_fee: {
    standard: number
    express: number
  }
}

interface DeliveryFeesFormProps {
  data: DeliveryFeesData
  onUpdate: (updates: Partial<DeliveryFeesData>) => void
  isActive: boolean
  onToggle: () => void
}

export default function DeliveryFeesForm({ data, onUpdate, isActive, onToggle }: DeliveryFeesFormProps) {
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
        body: JSON.stringify({ deliveryFees: formData.delivery_fee }),
      })

      if (response.ok) {
        onUpdate(formData)
        setIsEditing(false)
      }
    } catch (error) {
      console.error("Error updating delivery fees:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData(data)
    setIsEditing(false)
  }

  const updateFee = (type: "standard" | "express", value: string) => {
    const numValue = Number.parseFloat(value) || 0
    setFormData({
      ...formData,
      delivery_fee: {
        ...formData.delivery_fee,
        [type]: numValue,
      },
    })
  }

  return (
    <div className={styles.formSection}>
      <div className={styles.sectionHeader} onClick={onToggle}>
        <h3 className={styles.sectionTitle}>Delivery Fees</h3>
        {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </div>

      {isActive && (
        <div className={styles.sectionContent}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Standard Delivery Fee *</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputPrefix}>$</span>
                  <input
                    type="number"
                    value={formData.delivery_fee.standard}
                    onChange={(e) => updateFee("standard", e.target.value)}
                    disabled={!isEditing}
                    required
                    min="1"
                    step="0.01"
                    className={styles.input}
                  />
                </div>
                <small className={styles.helpText}>Minimum fee for standard delivery</small>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Express Delivery Fee *</label>
                <div className={styles.inputGroup}>
                  <span className={styles.inputPrefix}>$</span>
                  <input
                    type="number"
                    value={formData.delivery_fee.express}
                    onChange={(e) => updateFee("express", e.target.value)}
                    disabled={!isEditing}
                    required
                    min="1"
                    step="0.01"
                    className={styles.input}
                  />
                </div>
                <small className={styles.helpText}>Fee for express delivery service</small>
              </div>
            </div>

            <div className={styles.feeComparison}>
              <div className={styles.comparisonCard}>
                <h4>Standard Delivery</h4>
                <p className={styles.feeAmount}>${formData.delivery_fee.standard}</p>
                <p className={styles.feeDescription}>Regular delivery within 2-3 business days</p>
              </div>
              <div className={styles.comparisonCard}>
                <h4>Express Delivery</h4>
                <p className={styles.feeAmount}>${formData.delivery_fee.express}</p>
                <p className={styles.feeDescription}>Fast delivery within 24 hours</p>
              </div>
            </div>

            <div className={styles.formActions}>
              {!isEditing ? (
                <button type="button" onClick={() => setIsEditing(true)} className={styles.editButton}>
                  Edit Delivery Fees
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
