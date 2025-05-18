"use client"

import type React from "react"

import { useState, useRef } from "react"
import WhatsAppRichEditor from "../whatsapp-rich-editor"
import styles from "./form-sections.module.css"
import { ProductFormData } from "../add-product-form"
import Image from "next/image"

interface BasicInfoSectionProps {
  formData: {
    name: string
    price: string
    description: string
    image: File | null
    gallery: File[]
  }
  errors: Record<string, string>
  onChange: (field: keyof ProductFormData, value: any) => void
}

export default function BasicInfoSection({ formData, errors, onChange }: BasicInfoSectionProps) {
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const galleryInputRef = useRef<HTMLInputElement>(null)

  // Handle main image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    onChange("image", file)

    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        setPreviewImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      setPreviewImage(null)
    }
  }

  // Handle gallery images selection
  const handleGalleryImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const currentGallery = [...(formData.gallery ?? [])]
    const newFiles = [...currentGallery, ...files]

    onChange("gallery", newFiles)

    // Create previews for all images
    const newPreviews: string[] = []

    newFiles.forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => {
        newPreviews.push(reader.result as string)
        if (newPreviews.length === newFiles.length) {
          setGalleryPreviews(newPreviews)
        }
      }
      reader.readAsDataURL(file)
    })
  }

  // Remove a gallery image
  const removeGalleryImage = (index: number) => {
    const updatedGallery = [...(formData.gallery ?? [])]
    updatedGallery.splice(index, 1)
    onChange("gallery", updatedGallery)

    const updatedPreviews = [...galleryPreviews]
    updatedPreviews.splice(index, 1)
    setGalleryPreviews(updatedPreviews)
  }

  return (
    <div className={styles.formSection}>
      <h3 className={styles.sectionTitle}>Basic Information</h3>

      <div className={styles.formGroup}>
        <label htmlFor="name" className={styles.label}>
          Product Name <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => onChange("name", e.target.value)}
          className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
          placeholder="Enter product name"
        />
        {errors.name && <p className={styles.errorText}>{errors.name}</p>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="price" className={styles.label}>
          Price <span className={styles.required}>*</span>
        </label>
        <input
          type="number"
          id="price"
          value={formData.price}
          onChange={(e) => onChange("price", e.target.value)}
          className={`${styles.input} ${errors.price ? styles.inputError : ""}`}
          placeholder="Enter price"
          min="0"
          step="0.01"
        />
        {errors.price && <p className={styles.errorText}>{errors.price}</p>}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="description" className={styles.label}>
          Description
        </label>
        <WhatsAppRichEditor
          value={formData.description}
          onChange={(value) => onChange("description", value)}
          placeholder="Enter product description"
          error={!!errors.description}
          rows={6}
        />
        {errors.description && <p className={styles.errorText}>{errors.description}</p>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>
          Main Product Image <span className={styles.required}>*</span>
        </label>
        <div className={styles.imageUploadContainer}>
          <div
            className={`${styles.imagePreview} ${errors.image ? styles.imagePreviewError : ""}`}
            onClick={() => fileInputRef.current?.click()}
          >
            {previewImage ? (
              <Image width={100} height={100} src={previewImage || "/placeholder.svg"} alt="Product preview" className={styles.previewImg} />
            ) : (
              <div className={styles.uploadPlaceholder}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Click to upload image</span>
              </div>
            )}
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className={styles.fileInput}
          />
        </div>
        {errors.image && <p className={styles.errorText}>{errors.image}</p>}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Gallery Images (Optional)</label>
        <div className={styles.galleryContainer}>
          {galleryPreviews.map((preview, index) => (
            <div key={index} className={styles.galleryItem}>
              <Image width={100} height={100} src={preview || "/placeholder.svg"} alt={`Gallery ${index + 1}`} className={styles.galleryImage} />
              <button type="button" className={styles.removeGalleryImage} onClick={() => removeGalleryImage(index)}>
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
          ))}

          <div className={styles.addGalleryImage} onClick={() => galleryInputRef.current?.click()}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <input
            type="file"
            ref={galleryInputRef}
            onChange={handleGalleryImagesChange}
            accept="image/*"
            multiple
            className={styles.fileInput}
          />
        </div>
      </div>
    </div>
  )
}
