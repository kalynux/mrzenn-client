"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import EditProductForm from "@/app/components/products/edit-product-form"
import styles from "./edit-product-page.module.css"

// Define the product data structure (same as in product details page)
export interface ProductData {
  id: string
  product_code: string
  name: string
  price: number
  image: string
  gallery_images?: string[]
  isAvailable: boolean
  hasDeliveryFee: boolean
  country: string
  region: string[]
  description?: string
  delivery_methods: {
    pickup: boolean
    pickup_address?: string
    home_delivery: boolean
    delivery_agent?: {
      id: string
      name: string
      phone: string
      whatsapp: string
    }
  }
  payment_options: {
    cash: boolean
    bank_transfer: boolean
    mobile_money: boolean
  }
  faqs?: {
    question: string
    answer: string
  }[]
}

export default function EditProductPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.id as string

  const [product, setProduct] = useState<ProductData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we'll simulate a delay and return mock data
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock product data
        const mockProduct: ProductData = {
          id: productId,
          product_code: "SHIRT-001",
          name: "Premium Cotton T-Shirt",
          price: 19.99,
          image: "/placeholder.svg?height=600&width=600",
          gallery_images: [
            "/placeholder.svg?height=600&width=600&text=Image+1",
            "/placeholder.svg?height=600&width=600&text=Image+2",
            "/placeholder.svg?height=600&width=600&text=Image+3",
          ],
          isAvailable: true,
          hasDeliveryFee: false,
          country: "Cameroon",
          region: ["Centre", "Littoral", "West"],
          description:
            '*Premium Cotton T-Shirt*\n\n_Available in multiple colors and sizes_\n\nOur premium cotton t-shirt is made from 100% organic cotton, providing exceptional comfort and durability.\n\n*Features:*\n• Breathable fabric\n• Reinforced stitching\n• Pre-shrunk\n• Eco-friendly dyes\n\n*Sizing Guide:*\n1. Small: Chest 36-38"\n2. Medium: Chest 39-41"\n3. Large: Chest 42-44"\n\n~Limited time offer~ *Now with free shipping!*',
          delivery_methods: {
            pickup: true,
            pickup_address: "123 Main Street, Douala, Cameroon",
            home_delivery: true,
            delivery_agent: {
              id: "DEL-001",
              name: "Express Delivery Services",
              phone: "+237 123 456 789",
              whatsapp: "+237123456789",
            },
          },
          payment_options: {
            cash: true,
            bank_transfer: false,
            mobile_money: true,
          },
          faqs: [
            {
              question: "How long does delivery take?",
              answer:
                "Delivery typically takes 2-3 business days within major cities, and 4-7 business days for other regions.",
            },
            {
              question: "Can I return the product if it doesn't fit?",
              answer:
                "Yes, you can return the product within 7 days of delivery if it's in its original condition with tags attached.",
            },
          ],
        }

        setProduct(mockProduct)
        setIsLoading(false)
      } catch (err) {
        console.error("Error fetching product details:", err)
        setError("Failed to load product details. Please try again later.")
        setIsLoading(false)
      }
    }

    if (productId) {
      fetchProductDetails()
    }
  }, [productId])

  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading product details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <p className={styles.errorMessage}>{error}</p>
        <button className={styles.retryButton} onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    )
  }

  if (!product) {
    return (
      <div className={styles.errorContainer}>
        <p className={styles.errorMessage}>Product not found</p>
        <button className={styles.backButton} onClick={() => router.back()}>
          Back to Products
        </button>
      </div>
    )
  }

  return (
    <div className={styles.editProductPage}>
      <EditProductForm product={product} onSuccess={() => router.push(`/dashboard/products/${productId}`)} />
    </div>
  )
}
