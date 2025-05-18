"use client"

import type { ProductFormData } from "../add-product-form"
import styles from "../add-product-form.module.css"

interface FaqSectionProps {
  formData: ProductFormData
  onChange: (field: keyof ProductFormData, value: any) => void
  errors: Record<string, string>
}

export default function FaqSection({ formData, onChange, errors }: FaqSectionProps) {
  // Handle FAQ input changes
  const handleFaqChange = (index: number, field: "question" | "answer", value: string) => {
    const updatedFaqs = [...formData.faqs]
    updatedFaqs[index] = {
      ...updatedFaqs[index],
      [field]: value,
    }
    onChange("faqs", updatedFaqs)
  }

  // Add a new FAQ
  const handleAddFaq = () => {
    onChange("faqs", [...formData.faqs, { question: "", answer: "" }])
  }

  // Remove an FAQ
  const handleRemoveFaq = (index: number) => {
    const updatedFaqs = [...formData.faqs]
    updatedFaqs.splice(index, 1)
    onChange("faqs", updatedFaqs)
  }

  return (
    <div className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Additional Information</h2>

      <div className={styles.formGroup}>
        <label className={styles.label}>Frequently Asked Questions (Optional)</label>
        <p className={styles.helpText}>Add common questions and answers about your product</p>

        {formData.faqs.map((faq, index) => (
          <div key={index} className={styles.faqItem}>
            <div className={styles.faqHeader}>
              <span className={styles.faqNumber}>FAQ #{index + 1}</span>
              {index > 0 && (
                <button type="button" className={styles.removeFaqButton} onClick={() => handleRemoveFaq(index)}>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M18 6L6 18M6 6l12 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Remove
                </button>
              )}
            </div>

            <div className={styles.faqInputGroup}>
              <input
                type="text"
                className={styles.input}
                value={faq.question}
                onChange={(e) => handleFaqChange(index, "question", e.target.value)}
                placeholder="Question"
              />
              <textarea
                className={styles.textarea}
                value={faq.answer}
                onChange={(e) => handleFaqChange(index, "answer", e.target.value)}
                placeholder="Answer"
                rows={3}
              ></textarea>
            </div>
          </div>
        ))}

        <button type="button" className={styles.addButton} onClick={handleAddFaq}>
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 5v14M5 12h14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Add Another FAQ
        </button>
      </div>
    </div>
  )
}
