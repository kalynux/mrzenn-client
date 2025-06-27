"use client"

import { useState } from "react"
import styles from "./command-display.module.css"
import { useLanguage } from "../language-provider"

interface CommandExample {
  pattern: string
  description: string
  example: string
  validation?: string
  transformation?: string
  note?: string
}

interface CommandDisplayProps {
  name: string
  command: CommandExample
}

export default function CommandDisplay({ name, command }: CommandDisplayProps) {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false)

  // Format the command name for display
  const formatCommandName = (name: string) => {
    return name
      .replace(/([A-Z])/g, " $1") // Add space before capital letters
      .replace(/^./, (str) => str.toUpperCase()) // Capitalize first letter
      .replace("Home Delivery", "Home Delivery")
      .replace("More Options", "More Options")
      .replace("More From Vendor", "More From Vendor")
      .replace("Vendor Contact", "Vendor Contact")
  }

  return (
    <div className={styles.commandCard}>
      <div className={styles.commandHeader} onClick={() => setIsExpanded(!isExpanded)}>
        <h3>{formatCommandName(name)}</h3>
        <button
          className={`${styles.expandButton} ${isExpanded ? styles.expanded : ""}`}
          aria-label={isExpanded ? "Collapse command details" : "Expand command details"}
        >
          <span className={styles.expandIcon}></span>
        </button>
      </div>

      <div className={`${styles.commandDetails} ${isExpanded ? styles.expanded : ""}`}>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>{t('help.pattern')}:</span>
          <code className={styles.codeBlock}>{command.pattern}</code>
        </div>

        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>{t('help.description')}:</span>
          <span>{command.description}</span>
        </div>

        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>{t('help.command.example')}:</span>
          <code className={styles.codeBlock}>{command.example}</code>
        </div>

        {command.validation && (
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>{t('help.validation')}:</span>
            <span>{command.validation}</span>
          </div>
        )}

        {command.transformation && (
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>{t('help.transformation')}:</span>
            <span>{command.transformation}</span>
          </div>
        )}

        {command.note && (
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>{t('help.note')}:</span>
            <span className={styles.note}>{command.note}</span>
          </div>
        )}

        <button
          className={styles.copyButton}
          onClick={(e) => {
            e.stopPropagation();
            navigator.clipboard.writeText(command.example.split(" ")[0]);
          }}
        >
          {t('help.copy_command')}
        </button>

      </div>
    </div>
  )
}
