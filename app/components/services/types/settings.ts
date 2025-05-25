export interface NotificationPreference {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
}

export interface Ticket {
    id: string;
    subject: string;
    status: 'open' | 'closed' | 'pending';
    createdAt: string;
    messages: TicketMessage[];
}

export interface TicketMessage {
    id: string;
    sender: 'user' | 'support';
    message: string;
    timestamp: string;
}
