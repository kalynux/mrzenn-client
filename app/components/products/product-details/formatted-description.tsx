"use client"

import styles from "./formatted-description.module.css"

interface FormattedDescriptionProps {
  description: string
}

export default function FormattedDescription({ description }: FormattedDescriptionProps) {
  // Format WhatsApp text for display
  const formatWhatsAppText = (text: string) => {
    if (!text) return ""

    // Replace WhatsApp formatting with HTML
    let formattedText = text
      // Bold
      .replace(/\*(.*?)\*/g, "<strong>$1</strong>")
      // Italic
      .replace(/_(.*?)_/g, "<em>$1</em>")
      // Strikethrough
      .replace(/~(.*?)~/g, "<del>$1</del>")
      // Monospace
      .replace(/```(.*?)```/g, "<code>$1</code>")
      // Bullet lists
      .replace(/^• (.*)$/gm, "<li>$1</li>")
      // Numbered lists
      .replace(/^\d+\. (.*)$/gm, "<li>$1</li>")

    // Wrap lists in <ul> or <ol>
    if (formattedText.includes("<li>")) {
      // Find all consecutive list items
      const listPattern = /(<li>.*?<\/li>)+/g
      formattedText = formattedText.replace(listPattern, (match) => {
        // Check if it's a numbered list by looking at the original text
        const correspondingText = text.substring(
          text.indexOf(match.replace(/<li>(.*?)<\/li>/g, "$1")),
          text.indexOf(match.replace(/<li>(.*?)<\/li>/g, "$1")) + match.length,
        )

        if (correspondingText.match(/^\d+\. /m)) {
          return `<ol>${match}</ol>`
        }
        return `<ul>${match}</ul>`
      })
    }

    // Replace newlines with <br>
    formattedText = formattedText.replace(/\n/g, "<br>")

    return formattedText
  }

  return (
    <div
      className={styles.formattedDescription}
      dangerouslySetInnerHTML={{ __html: formatWhatsAppText(description) }}
    />
  )
}
