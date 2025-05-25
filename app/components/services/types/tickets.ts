export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type TicketPriority = 'HIGH' | 'MEDIUM' | 'LOW';

// Ticket subject options
export const TICKET_SUBJECTS = [
    'Payment Issue',
    'Delivery Agent Issue',
    'Delivery Requirements Issue',
    'Information Request',
    'Other',
] as const;

export type TicketSubject = (typeof TICKET_SUBJECTS)[number];

export interface TicketNote {
    _id: string;
    notes: string;
    createdAt: string;
    role: string;
    userInfo: {
        _id: string;
        firstName: string;
        lastName: string;
        avatar?: string | string[];
    };
}

// export interface TicketResponse {
//     _id: string;
//     ticketCode: string;
//     subject: string;
//     description: string;
//     status: TicketStatus;
//     priority: TicketPriority;
//     createdAt: string;
//     updatedAt: string;
//     agencyId: {
//         name: string;
//         logo?: string[];
//     };
//     assignedTo?: string;
//     assignedToInfo?: {
//         firstName: string;
//         lastName: string;
//         role: string;
//         avatar?: string | string[];
//     };
// }

export interface TicketRequest {
    agencyId: string;
    subject: TicketSubject;
    description: string;
}

export interface Ticket {
    _id: string;
    ticketCode: string;
    subject: string;
    description: string;
    status: TicketStatus;
    priority: TicketPriority;
    createdAt: string;
    updatedAt: string;
    agencyId: {
        name: string;
        logo?: string[];
    };
    assignedTo: string;
    assignedToInfo?: {
        firstName: string;
        lastName: string;
        role: string;
        avatar?: string | string[];
    };
    updateNotes: TicketNote[];
}
