"use client"

import styles from "./error-popup.module.css"

interface ErrorPopupProps {
  isOpen: boolean
  onClose: () => void
  errorMessage: string
  onRetry: () => void
}

export default function ErrorPopup({ isOpen, onClose, errorMessage, onRetry }: ErrorPopupProps) {
  if (!isOpen) return null

  const handleRetry = () => {
    onClose()
    onRetry()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.errorIcon}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" fill="#EF4444" />
              <path
                d="M15 9l-6 6M9 9l6 6"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className={styles.title}>Order Submission Failed</h2>
          <p className={styles.subtitle}>We encountered an issue while processing your order.</p>
        </div>

        <div className={styles.content}>
          <div className={styles.errorDetails}>
            <h3 className={styles.errorTitle}>Error Details</h3>
            <p className={styles.errorMessage}>{errorMessage}</p>
          </div>

          <div className={styles.suggestions}>
            <h4 className={styles.suggestionsTitle}>What you can do:</h4>
            <ul className={styles.suggestionsList}>
              <li>Check your internet connection</li>
              <li>Verify all form fields are filled correctly</li>
              <li>Try submitting the order again</li>
              <li>Contact support if the problem persists</li>
            </ul>
          </div>
        </div>

        <div className={styles.actions}>
          <button onClick={handleRetry} className={`${styles.button} ${styles.retryButton}`}>
            Return to Form
          </button>
          <button onClick={onClose} className={`${styles.button} ${styles.cancelButton}`}>
            Cancel
          </button>
        </div>

        <button onClick={onClose} className={styles.closeButton} aria-label="Close popup">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
    </div>
  )
}
