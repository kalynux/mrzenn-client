"use client"

import { EditFormData } from "../edit-product-form"
import styles from "./edit-sections.module.css"

interface EditLocationInfoProps {
  country: string
  region: string[]
  onChange: (field: keyof EditFormData, value: any) => void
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

export default function EditLocationInfo({ country, region, onChange, errors }: EditLocationInfoProps) {
  // Handle region selection
  const handleRegionChange = (selectedRegion: string) => {
    const currentRegions = [...region]
    const index = currentRegions.indexOf(selectedRegion)

    if (index === -1) {
      // Add the region if it's not already selected
      onChange("region", [...currentRegions, selectedRegion])
    } else {
      // Remove the region if it's already selected
      currentRegions.splice(index, 1)
      onChange("region", currentRegions)
    }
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
          value={country}
          onChange={(e) => onChange("country", e.target.value)}
          disabled
        >
          {africanCountries.map((c) => (
            <option key={c} value={c}>
              {c}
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
          {cameroonRegions.map((r) => (
            <div key={r} className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id={`region-${r}`}
                checked={region.includes(r)}
                onChange={() => handleRegionChange(r)}
                className={styles.checkbox}
              />
              <label htmlFor={`region-${r}`} className={styles.checkboxLabel}>
                {r}
              </label>
            </div>
          ))}
        </div>
        {errors.region && <span className={styles.errorText}>{errors.region}</span>}
        <p className={styles.helpText}>Select all regions where this product is available</p>
      </div>
    </div>
  )
}
