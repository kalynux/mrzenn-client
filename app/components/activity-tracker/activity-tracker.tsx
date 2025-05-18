"use client"

import { useState, useEffect } from "react"
import ConversationItem from "./conversation-item"
import styles from "./activity-tracker.module.css"

// Types for our data
interface Message {
  username: string
  whatsapp_number: string
  product_code: string
  product_image: string
  message: string
  time: string
}

interface Conversation {
  id: string
  username: string
  whatsapp_number: string
  lastMessage: string
  lastMessageTime: string
  isExpanded: boolean
  messages: Message[] | null
  isLoading: boolean
}

export default function ActivityTracker() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch conversations on component mount
  useEffect(() => {
    const fetchConversations = async () => {
      try {
        // In a real app, this would be an API call
        // For demo purposes, we'll simulate a delay and return mock data
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const mockConversations: Conversation[] = [
          {
            id: "1",
            username: "John Doe",
            whatsapp_number: "+1234567890",
            lastMessage: "I'm interested in the blue shirt. Is it available in medium size?",
            lastMessageTime: "2025-05-17T10:30:00",
            isExpanded: false,
            messages: null,
            isLoading: false,
          },
          {
            id: "2",
            username: "Jane Smith",
            whatsapp_number: "+0987654321",
            lastMessage: "When will my order #12345 be delivered?",
            lastMessageTime: "2025-05-17T09:15:00",
            isExpanded: false,
            messages: null,
            isLoading: false,
          },
          {
            id: "3",
            username: "Michael Johnson",
            whatsapp_number: "+1122334455",
            lastMessage: "Do you have this in red color?",
            lastMessageTime: "2025-05-16T18:45:00",
            isExpanded: false,
            messages: null,
            isLoading: false,
          },
          {
            id: "4",
            username: "Sarah Williams",
            whatsapp_number: "+5566778899",
            lastMessage: "Thank you for the information!",
            lastMessageTime: "2025-05-16T14:20:00",
            isExpanded: false,
            messages: null,
            isLoading: false,
          },
          {
            id: "5",
            username: "David Brown",
            whatsapp_number: "+2233445566",
            lastMessage: "Is there a discount for bulk orders?",
            lastMessageTime: "2025-05-15T16:10:00",
            isExpanded: false,
            messages: null,
            isLoading: false,
          },
        ]

        setConversations(mockConversations)
        setIsLoading(false)
      } catch (err) {
        console.error("Error fetching conversations:", err)
        setError("Failed to load conversations. Please try again later.")
        setIsLoading(false)
      }
    }

    fetchConversations()
  }, [])

  // Function to toggle conversation expansion
  const toggleConversation = async (id: string) => {
    setConversations((prevConversations) =>
      prevConversations.map((conv) => {
        if (conv.id === id) {
          // If we're expanding and don't have messages yet, set loading state
          if (!conv.isExpanded && !conv.messages) {
            return { ...conv, isExpanded: !conv.isExpanded, isLoading: true }
          }
          // Otherwise just toggle the expanded state
          return { ...conv, isExpanded: !conv.isExpanded }
        }
        return conv
      }),
    )

    // If we're expanding and don't have messages yet, fetch them
    const conversation = conversations.find((c) => c.id === id)
    if (conversation && !conversation.isExpanded && !conversation.messages) {
      await fetchMessages(id)
    }
  }

  // Function to fetch messages for a conversation
  const fetchMessages = async (id: string) => {
    try {
      // In a real app, this would be an API call with the conversation ID
      // For demo purposes, we'll simulate a delay and return mock data
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Generate mock messages based on the conversation ID
      const mockMessages: Message[] = generateMockMessages(id)

      // Update the conversation with the fetched messages
      setConversations((prevConversations) =>
        prevConversations.map((conv) => {
          if (conv.id === id) {
            return { ...conv, messages: mockMessages, isLoading: false }
          }
          return conv
        }),
      )
    } catch (err) {
      console.error(`Error fetching messages for conversation ${id}:`, err)

      // Update the conversation to show the error state
      setConversations((prevConversations) =>
        prevConversations.map((conv) => {
          if (conv.id === id) {
            return { ...conv, isLoading: false, error: "Failed to load messages" }
          }
          return conv
        }),
      )
    }
  }

  // Helper function to generate mock messages
  const generateMockMessages = (id: string): Message[] => {
    const conversation = conversations.find((c) => c.id === id)
    if (!conversation) return []

    const { username, whatsapp_number } = conversation

    // Different product codes and images based on conversation ID
    const productDetails = {
      "1": { code: "BLU-SHIRT-M", image: "/placeholder.svg?height=100&width=100" },
      "2": { code: "ORD-12345", image: "/placeholder.svg?height=100&width=100" },
      "3": { code: "RED-DRESS-S", image: "/placeholder.svg?height=100&width=100" },
      "4": { code: "BLK-SHOES-9", image: "/placeholder.svg?height=100&width=100" },
      "5": { code: "WHT-TSHIRT-L", image: "/placeholder.svg?height=100&width=100" },
    }

    const product = productDetails[id as keyof typeof productDetails]

    // Generate a conversation with 3-6 messages
    const messageCount = 3 + Math.floor(Math.random() * 4)
    const messages: Message[] = []

    // Create messages with timestamps going back in time
    const lastMessageDate = new Date(conversation.lastMessageTime)

    for (let i = 0; i < messageCount; i++) {
      const messageTime = new Date(lastMessageDate)
      // Each message is 5-15 minutes before the previous one
      messageTime.setMinutes(messageTime.getMinutes() - (5 + Math.floor(Math.random() * 10) * i))

      const isBot = i % 2 === 1 // Alternate between user and bot messages

      messages.push({
        username,
        whatsapp_number,
        product_code: product.code,
        product_image: product.image,
        message: isBot ? getBotMessage(id, i) : getUserMessage(id, i),
        time: messageTime.toISOString(),
      })
    }

    // Sort messages by time (newest first)
    return messages.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
  }

  // Helper functions to generate realistic messages
  const getUserMessage = (id: string, index: number): string => {
    const userMessages = {
      "1": [
        "Hi, I'm interested in the blue shirt I saw on your website.",
        "Do you have it available in medium size?",
        "Great! How much is shipping to my location?",
      ],
      "2": ["Hello, I placed order #12345 yesterday.", "When will it be delivered?", "Thanks for the information!"],
      "3": [
        "I like the dress you have on display.",
        "Do you have it in red color?",
        "What sizes do you have available?",
      ],
      "4": [
        "I need some information about your products.",
        "Thank you for the detailed explanation!",
        "I'll place an order soon.",
      ],
      "5": [
        "Do you offer discounts for bulk orders?",
        "We need about 50 t-shirts for our company event.",
        "That sounds reasonable. I'll send you the design soon.",
      ],
    }

    const messages = userMessages[id as keyof typeof userMessages] || ["Hello", "Thank you", "Great!"]
    return messages[index % messages.length]
  }

  const getBotMessage = (id: string, index: number): string => {
    const botMessages = {
      "1": [
        "Hello! Yes, we have the blue shirt you're interested in.",
        "Yes, we have medium size in stock. Would you like to place an order?",
        "Shipping to your location is $5.99 and takes 3-5 business days.",
      ],
      "2": [
        "Hi there! I can help you with your order #12345.",
        "Your order is currently being processed and will be shipped tomorrow. Expected delivery is within 3-5 business days.",
        "You're welcome! Let us know if you have any other questions.",
      ],
      "3": [
        "Thank you for your interest in our dresses!",
        "Yes, we do have that dress in red color. It's one of our most popular items.",
        "We have sizes S, M, and L available in red. Would you like to know the price?",
      ],
      "4": [
        "I'd be happy to provide information about our products. What would you like to know?",
        "You're welcome! We're here to help if you have any more questions.",
        "We look forward to your order. Thank you for your interest!",
      ],
      "5": [
        "Yes, we do offer discounts for bulk orders over 20 items.",
        "For 50 t-shirts, we can offer a 15% discount on the total price.",
        "Perfect! We'll be waiting for your design to proceed with the order.",
      ],
    }

    const messages = botMessages[id as keyof typeof botMessages] || [
      "How can I help you?",
      "Thank you for your message",
      "Is there anything else you need?",
    ]
    return messages[index % messages.length]
  }

  return (
    <div className={styles.activityTracker}>
      <div className={styles.header}>
        <h1 className={styles.title}>Activity Tracking</h1>
        <p className={styles.subtitle}>Monitor customer conversations with your WhatsApp bot</p>
      </div>

      {isLoading ? (
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <p>Loading conversations...</p>
        </div>
      ) : error ? (
        <div className={styles.errorContainer}>
          <p className={styles.errorMessage}>{error}</p>
          <button className={styles.retryButton} onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      ) : (
        <div className={styles.conversationsList}>
          {conversations.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No conversations found</p>
            </div>
          ) : (
            conversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                onToggle={() => toggleConversation(conversation.id)}
              />
            ))
          )}
        </div>
      )}
    </div>
  )
}
