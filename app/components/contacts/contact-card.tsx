"use client"

import type React from "react"
import { Phone, Mail, MapPin, MessageCircle, Globe, Clock } from "lucide-react"
import styles from "./contact-card.module.css"

export type ContactType = "phone" | "email" | "address" | "whatsapp" | "website" | "hours"

interface ContactCardProps {
  type: ContactType
  value: string
  label?: string
  clickable?: boolean
  className?: string
}

const ContactCard: React.FC<ContactCardProps> = ({ type, value, label, clickable = true, className = "" }) => {
  const getIcon = () => {
    switch (type) {
      case "phone":
        return <Phone className={styles.icon} />
      case "email":
        return <Mail className={styles.icon} />
      case "address":
        return <MapPin className={styles.icon} />
      case "whatsapp":
        return <MessageCircle className={styles.icon} />
      case "website":
        return <Globe className={styles.icon} />
      case "hours":
        return <Clock className={styles.icon} />
      default:
        return <Phone className={styles.icon} />
    }
  }

  const getHref = () => {
    if (!clickable) return undefined

    switch (type) {
      case "phone":
        return `tel:${value}`
      case "email":
        return `mailto:${value}`
      case "address":
        return `https://maps.google.com/?q=${encodeURIComponent(value)}`
      case "whatsapp":
        return `https://wa.me/${value.replace(/[^\d]/g, "")}`
      case "website":
        return value.startsWith("http") ? value : `https://${value}`
      default:
        return undefined
    }
  }

  const getLabel = () => {
    if (label) return label

    switch (type) {
      case "phone":
        return "Phone"
      case "email":
        return "Email"
      case "address":
        return "Address"
      case "whatsapp":
        return "WhatsApp"
      case "website":
        return "Website"
      case "hours":
        return "Hours"
      default:
        return "Contact"
    }
  }

  const href = getHref()
  const cardClasses = `${styles.card} ${clickable && href ? styles.clickable : ""} ${className}`

  const cardContent = (
    <>
      <div className={styles.iconContainer}>{getIcon()}</div>
      <div className={styles.content}>
        <div className={styles.label}>{getLabel()}</div>
        <div className={styles.value}>{value}</div>
      </div>
    </>
  )

  if (clickable && href) {
    return (
      <a
        href={href}
        className={cardClasses}
        target={type === "website" || type === "address" ? "_blank" : undefined}
        rel={type === "website" || type === "address" ? "noopener noreferrer" : undefined}
        aria-label={`${getLabel()}: ${value}`}
      >
        {cardContent}
      </a>
    )
  }

  return (
    <div className={cardClasses} role="button" tabIndex={0}>
      {cardContent}
    </div>
  )
}

export default ContactCard
