"use client"

import Link from "next/link"
import type { ProductData } from "@/app/dashboard/products/[id]/page"
import ImageGallery from "./image-gallery"
import FormattedDescription from "./formatted-description"
import DeliveryInfo from "./delivery-info"
import LocationInfo from "./location-info"
import FaqSection from "./faq-section"
import styles from "./product-details.module.css"

interface ProductDetailsProps {
  product: ProductData
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  // Format price with currency symbol
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "XAF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  // Generate WhatsApp share link
  const generateWhatsAppLink = () => {
    const text = `Check out this product: ${product.name} - ${formatPrice(product.price)}. Product code: ${product.product_code}`
    return `https://wa.me/?text=${encodeURIComponent(text)}`
  }

  return (
    <div className={styles.productDetails}>
      <div className={styles.breadcrumbs}>
        <Link href="/dashboard/products">Products</Link>
        <span className={styles.breadcrumbSeparator}>/</span>
        <span className={styles.currentPage}>{product.name}</span>
      </div>

      <div className={styles.productHeader}>
        <div className={styles.productTitleContainer}>
          <h1 className={styles.productTitle}>{product.name}</h1>
          <div className={`${styles.statusBadge} ${product.isAvailable ? styles.active : styles.inactive}`}>
            {product.isAvailable ? "Active" : "Inactive"}
          </div>
        </div>
        <p className={styles.productCode}>{product.product_code}</p>
      </div>

      <div className={styles.productContent}>
        <div className={styles.productGallery}>
          <ImageGallery mainImage={product.image} galleryImages={product.gallery_images || []} />
        </div>

        <div className={styles.productInfo}>
          <div className={styles.priceContainer}>
            <h2 className={styles.price}>{formatPrice(product.price)}</h2>
            {!product.hasDeliveryFee && (
              <div className={styles.freeDelivery}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M16 16v1a2 2 0 01-2 2H3a2 2 0 01-2-2v-7a2 2 0 012-2h2m3-4H9a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-1m-1 4l-3 3m0 0l-3-3m3 3V3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Free Delivery</span>
              </div>
            )}
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Description</h3>
            <FormattedDescription description={product.description || ""} />
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Delivery & Payment</h3>
            <DeliveryInfo deliveryMethods={product.delivery_methods} paymentOptions={product.payment_options} />
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Location</h3>
            <LocationInfo country={product.country} regions={product.region} />
          </div>

          {product.faqs && product.faqs.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Frequently Asked Questions</h3>
              <FaqSection faqs={product.faqs} />
            </div>
          )}

          <div className={styles.actions}>
            <Link href={`/dashboard/products/${product.id}/edit`} className={styles.editButton}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Edit Product
            </Link>
            <a href={generateWhatsAppLink()} target="_blank" rel="noopener noreferrer" className={styles.shareButton}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zM18 22a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Share on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
