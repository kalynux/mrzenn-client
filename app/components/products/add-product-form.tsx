"use client"

import { useState, useEffect, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import BasicInfoSection from "./form-sections/basic-info-section"
import DeliverySection from "./form-sections/delivery-section"
import LocationSection from "./form-sections/location-section"
import FaqSection from "./form-sections/faq-section"
import SuccessScreen from "./success-screen"
import styles from "./add-product-form.module.css"

// Define the product data structure
export interface ProductFormData {
  name: string
  price: string
  image: File | null
  imagePreview: string
  gallery: File[]
  galleryPreviews: string[]
  description: string
  isAvailable: boolean
  hasDeliveryFee: boolean
  deliveryMethods: string[]
  paymentOptions: string[]
  country: string
  region: string[]
  pickupAddress: string
  deliveryAgentId: string
  deliveryAgentName: string
  faqs: { question: string; answer: string }[]
}

// Define the initial form state
const initialFormData: ProductFormData = {
  name: "",
  price: "",
  image: null,
  imagePreview: "",
  gallery: [],
  galleryPreviews: [],
  description: "",
  isAvailable: false,
  hasDeliveryFee: false,
  deliveryMethods: [],
  paymentOptions: ["cash_payment"],
  country: "Cameroon",
  region: [],
  pickupAddress: "",
  deliveryAgentId: "",
  deliveryAgentName: "",
  faqs: [{ question: "", answer: "" }],
}

export default function AddProductForm() {
  const router = useRouter()
  const [formData, setFormData] = useState<ProductFormData>(initialFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [productCode, setProductCode] = useState("")

  // Check if all required fields are filled to determine if the product is available
  useEffect(() => {
    const requiredFieldsFilled =
      formData.name.trim() !== "" &&
      formData.image !== null &&
      formData.description.trim() !== "" &&
      formData.deliveryMethods.length > 0 &&
      formData.region.length > 0 &&
      (formData.deliveryMethods.includes("pickup") ? formData.pickupAddress.trim() !== "" : true) &&
      (formData.deliveryMethods.includes("home_delivery") ? formData.deliveryAgentId.trim() !== "" : true)

    setFormData((prev) => ({
      ...prev,
      isAvailable: requiredFieldsFilled,
    }))
  }, [
    formData.name,
    formData.image,
    formData.description,
    formData.deliveryMethods,
    formData.region,
    formData.pickupAddress,
    formData.deliveryAgentId,
  ])

  // Handle form field changes
  const handleChange = (
    field: keyof ProductFormData,
    value: string | boolean | string[] | File | File[] | { question: string; answer: string }[],
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    // Clear error for this field when user makes a change
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }))
    }
  }

  // Validate the form based on the current step
  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    if (step === 1) {
      // Validate basic info
      if (!formData.name.trim()) {
        newErrors.name = "Product name is required"
      }

      if (!formData.image) {
        newErrors.image = "Main product image is required"
      }

      if (!formData.description.trim()) {
        newErrors.description = "Product description is required"
      }
    } else if (step === 2) {
      // Validate delivery and payment
      if (formData.deliveryMethods.length === 0) {
        newErrors.deliveryMethods = "At least one delivery method must be selected"
      }
    } else if (step === 3) {
      // Validate location
      if (formData.region.length === 0) {
        newErrors.region = "At least one region must be selected"
      }

      if (formData.deliveryMethods.includes("pickup") && !formData.pickupAddress.trim()) {
        newErrors.pickupAddress = "Pickup address is required when pickup is selected"
      }

      if (formData.deliveryMethods.includes("home_delivery") && !formData.deliveryAgentId.trim()) {
        newErrors.deliveryAgentId = "Delivery agent is required when home delivery is selected"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle next step
  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1)
      window.scrollTo(0, 0)
    }
  }

  // Handle previous step
  const handlePrevStep = () => {
    setCurrentStep((prev) => prev - 1)
    window.scrollTo(0, 0)
  }

  // Handle form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!validateStep(currentStep)) {
      return
    }

    setIsSubmitting(true)

    try {
      // In a real app, this would be an API call to save the product
      // For demo purposes, we'll simulate a delay and success
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Generate a random product code
      const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase()
      setProductCode(`PROD-${randomCode}`)

      // Show success screen
      setIsSubmitted(true)
    } catch (error) {
      console.error("Error submitting product:", error)
      setErrors({
        submit: "Failed to add product. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // If the product was successfully submitted, show the success screen
  if (isSubmitted) {
    return (
      <SuccessScreen
        productCode={productCode}
        productName={formData.name}
        productPrice={formData.price}
        onViewDetails={() => router.push(`/dashboard/products/${productCode}`)}
      />
    )
  }

  return (
    <div className={styles.addProductContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>Add New Product</h1>
        <p className={styles.subtitle}>Fill in the details to add a new product to your inventory</p>
      </div>

      <div className={styles.formProgress}>
        <div className={styles.progressSteps}>
          <div className={`${styles.progressStep} ${currentStep >= 1 ? styles.active : ""}`}>
            <div className={styles.stepNumber}>1</div>
            <span className={styles.stepLabel}>Basic Info</span>
          </div>
          <div className={styles.progressLine}></div>
          <div className={`${styles.progressStep} ${currentStep >= 2 ? styles.active : ""}`}>
            <div className={styles.stepNumber}>2</div>
            <span className={styles.stepLabel}>Delivery & Payment</span>
          </div>
          <div className={styles.progressLine}></div>
          <div className={`${styles.progressStep} ${currentStep >= 3 ? styles.active : ""}`}>
            <div className={styles.stepNumber}>3</div>
            <span className={styles.stepLabel}>Location</span>
          </div>
          <div className={styles.progressLine}></div>
          <div className={`${styles.progressStep} ${currentStep >= 4 ? styles.active : ""}`}>
            <div className={styles.stepNumber}>4</div>
            <span className={styles.stepLabel}>Additional Info</span>
          </div>
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        {currentStep === 1 && <BasicInfoSection formData={formData} onChange={handleChange} errors={errors} />}

        {currentStep === 2 && <DeliverySection formData={formData} onChange={handleChange} errors={errors} />}

        {currentStep === 3 && <LocationSection formData={formData} onChange={handleChange} errors={errors} />}

        {currentStep === 4 && <FaqSection formData={formData} onChange={handleChange} errors={errors} />}

        {errors.submit && <div className={styles.errorMessage}>{errors.submit}</div>}

        <div className={styles.formActions}>
          {currentStep <= 4 ? (
            <button type="button" className={styles.nextButton} onClick={handleNextStep}>
              Next
            </button>
          ) : (
            <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting ? "Adding Product..." : "Add Product"}
            </button>
          )}
          
          {currentStep > 1 && (
            <button type="button" className={styles.backButton} onClick={handlePrevStep} disabled={isSubmitting}>
              Back
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
