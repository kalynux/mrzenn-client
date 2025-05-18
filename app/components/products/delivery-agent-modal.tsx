"use client"

import { useState } from "react"
import styles from "./delivery-agent-modal.module.css"

interface DeliveryAgent {
  id: string
  name: string
  regions: string[]
}

interface DeliveryAgentModalProps {
  agents: DeliveryAgent[]
  onSelect: (agentId: string, agentName: string) => void
  onClose: () => void
}

export default function DeliveryAgentModal({ agents, onSelect, onClose }: DeliveryAgentModalProps) {
  const [searchTerm, setSearchTerm] = useState("")

  // Filter agents based on search term
  const filteredAgents = agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h3 className={styles.modalTitle}>Select Delivery Agent</h3>
          <button className={styles.closeButton} onClick={onClose}>
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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

        <div className={styles.searchContainer}>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className={styles.agentsList}>
          {filteredAgents.length === 0 ? (
            <div className={styles.noResults}>No delivery agents found</div>
          ) : (
            filteredAgents.map((agent) => (
              <div key={agent.id} className={styles.agentItem} onClick={() => onSelect(agent.id, agent.name)}>
                <div className={styles.agentInfo}>
                  <span className={styles.agentId}>{agent.id}</span>
                  <span className={styles.agentName}>{agent.name}</span>
                  <div className={styles.agentRegions}>
                    {agent.regions.map((region) => (
                      <span key={region} className={styles.regionTag}>
                        {region}
                      </span>
                    ))}
                  </div>
                </div>
                <button className={styles.selectButton}>Select</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
