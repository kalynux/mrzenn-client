"use client"

import { useState } from "react"
import styles from "./faq-section.module.css"

interface FAQ {
  question: string
  answer: string
}

interface FaqSectionProps {
  faqs: FAQ[]
}

export default function FaqSection({ faqs }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className={styles.faqSection}>
      {faqs.map((faq, index) => (
        <div key={index} className={`${styles.faqItem} ${openIndex === index ? styles.open : ""}`}>
          <button className={styles.faqQuestion} onClick={() => toggleFaq(index)} aria-expanded={openIndex === index}>
            {faq.question}
            <svg className={styles.faqIcon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M19 9l-7 7-7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className={styles.faqAnswer}>
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
