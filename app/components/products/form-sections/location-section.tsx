"use client"

import { useState } from "react"
import type { ProductFormData } from "../add-product-form"
import DeliveryAgentModal from "../delivery-agent-modal"
import styles from "../add-product-form.module.css"

interface LocationSectionProps {
  formData: ProductFormData
  onChange: (field: keyof ProductFormData, value: any) => void
  errors: Record<string, string>
}

// List of regions in Cameroon
const cameroonRegions = [
  "Adamawa",
  "Centre",
  "East",
  "Far North",
  "Littoral",
  "North",
  "Northwest",
  "South",
  "Southwest",
  "West",
]

// List of African countries (for display only)
const africanCountries = [
  "Algeria",
  "Angola",
  "Benin",
  "Botswana",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cameroon",
  "Central African Republic",
  "Chad",
  "Comoros",
  "Congo",
  "Côte d'Ivoire",
  "Djibouti",
  "Egypt",
  "Equatorial Guinea",
  "Eritrea",
  "Eswatini",
  "Ethiopia",
  "Gabon",
  "Gambia",
  "Ghana",
  "Guinea",
  "Guinea-Bissau",
  "Kenya",
  "Lesotho",
  "Liberia",
  "Libya",
  "Madagascar",
  "Malawi",
  "Mali",
  "Mauritania",
  "Mauritius",
  "Morocco",
  "Mozambique",
  "Namibia",
  "Niger",
  "Nigeria",
  "Rwanda",
  "Sao Tome and Principe",
  "Senegal",
  "Seychelles",
  "Sierra Leone",
  "Somalia",
  "South Africa",
  "South Sudan",
  "Sudan",
  "Tanzania",
  "Togo",
  "Tunisia",
  "Uganda",
  "Zambia",
  "Zimbabwe",
]

// Mock delivery agents for demo
const mockDeliveryAgents = [
  { id: "DEL-001", name: "Express Delivery Services", regions: ["Centre", "Littoral"] },
  { id: "DEL-002", name: "Fast Track Logistics", regions: ["Centre", "West", "Northwest"] },
  { id: "DEL-003", name: "Cameroon Delivery Network", regions: ["Littoral", "Southwest", "South"] },
  { id: "DEL-004", name: "National Courier Services", regions: ["All Regions"] },
  { id: "DEL-005", name: "Urban Express", regions: ["Centre", "Littoral"] },
]

export default function LocationSection({ formData, onChange, errors }: LocationSectionProps) {
  const [showAgentModal, setShowAgentModal] = useState(false)
  const [agentSearchCode, setAgentSearchCode] = useState("")
  const [agentSearchError, setAgentSearchError] = useState("")

  // Handle region selection
  const handleRegionChange = (region: string) => {
    const currentRegions = [...formData.region]
    const index = currentRegions.indexOf(region)

    if (index === -1) {
      // Add the region if it's not already selected
      onChange("region", [...currentRegions, region])
    } else {
      // Remove the region if it's already selected
      currentRegions.splice(index, 1)
      onChange("region", currentRegions)
    }
  }

  // Handle delivery agent search
  const handleAgentSearch = () => {
    if (!agentSearchCode.trim()) {
      setShowAgentModal(true)
      return
    }

    // In a real app, this would be an API call to search for the agent
    // For demo purposes, we'll simulate a search in our mock data
    const agent = mockDeliveryAgents.find((a) => a.id === agentSearchCode.trim())

    if (agent) {
      onChange("deliveryAgentId", agent.id)
      onChange("deliveryAgentName", agent.name)
      setAgentSearchError("")
    } else {
      setAgentSearchError("Delivery agent not found. Try another code or select from the list.")
    }
  }

  // Handle delivery agent selection from modal
  const handleAgentSelect = (agentId: string, agentName: string) => {
    onChange("deliveryAgentId", agentId)
    onChange("deliveryAgentName", agentName)
    setShowAgentModal(false)
    setAgentSearchError("")
  }

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Location Information</h2>

      <div className={styles.formGroup}>
        <label htmlFor="country" className={styles.label}>
          Country <span className={styles.required}>*</span>
        </label>
        <select
          id="country"
          className={styles.select}
          value={formData.country}
          onChange={(e) => onChange("country", e.target.value)}
          disabled
        >
          {africanCountries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
        <p className={styles.helpText}>Currently, only Cameroon is supported</p>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>
          Regions <span className={styles.required}>*</span>
        </label>
        <div className={`${styles.checkboxGrid} ${errors.region ? styles.inputError : ""}`}>
          {cameroonRegions.map((region) => (
            <div key={region} className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id={`region-${region}`}
                checked={formData.region.includes(region)}
                onChange={() => handleRegionChange(region)}
                className={styles.checkbox}
              />
              <label htmlFor={`region-${region}`} className={styles.checkboxLabel}>
                {region}
              </label>
            </div>
          ))}
        </div>
        {errors.region && <span className={styles.errorText}>{errors.region}</span>}
        <p className={styles.helpText}>Select all regions where this product is available</p>
      </div>

      {formData.deliveryMethods.includes("pickup") && (
        <div className={styles.formGroup}>
          <label htmlFor="pickupAddress" className={styles.label}>
            Pickup Address <span className={styles.required}>*</span>
          </label>
          <textarea
            id="pickupAddress"
            className={`${styles.textarea} ${errors.pickupAddress ? styles.inputError : ""}`}
            value={formData.pickupAddress}
            onChange={(e) => onChange("pickupAddress", e.target.value)}
            placeholder="Enter the address where customers can pick up the product"
            rows={3}
          ></textarea>
          {errors.pickupAddress && <span className={styles.errorText}>{errors.pickupAddress}</span>}
        </div>
      )}

      {formData.deliveryMethods.includes("home_delivery") && (
        <div className={styles.formGroup}>
          <label htmlFor="deliveryAgentId" className={styles.label}>
            Delivery Agent <span className={styles.required}>*</span>
          </label>
          <div className={styles.inputGroup}>
            <input
              type="text"
              id="deliveryAgentId"
              className={`${styles.input} ${errors.deliveryAgentId ? styles.inputError : ""}`}
              value={agentSearchCode}
              onChange={(e) => setAgentSearchCode(e.target.value)}
              placeholder="Enter delivery agent code"
            />
            <button type="button" className={styles.searchButton} onClick={handleAgentSearch}>
              {agentSearchCode.trim() ? "Search" : "Add Agent"}
            </button>
          </div>
          {agentSearchError && <span className={styles.errorText}>{agentSearchError}</span>}
          {errors.deliveryAgentId && <span className={styles.errorText}>{errors.deliveryAgentId}</span>}

          {formData.deliveryAgentId && (
            <div className={styles.selectedAgent}>
              <div className={styles.agentInfo}>
                <span className={styles.agentId}>{formData.deliveryAgentId}</span>
                <span className={styles.agentName}>{formData.deliveryAgentName}</span>
              </div>
              <button
                type="button"
                className={styles.removeAgentButton}
                onClick={() => {
                  onChange("deliveryAgentId", "")
                  onChange("deliveryAgentName", "")
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M18 6L6 18M6 6l12 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Delivery Agent Selection Modal */}
      {showAgentModal && (
        <DeliveryAgentModal
          agents={mockDeliveryAgents}
          onSelect={handleAgentSelect}
          onClose={() => setShowAgentModal(false)}
        />
      )}
    </div>
  )
}
