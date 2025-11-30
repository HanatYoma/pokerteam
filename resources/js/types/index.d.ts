export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string;
}

export interface Room {
    id: number;
    uuid: string;
    is_revealed: boolean;
    options: number[] | null;
    created_at: string;
    updated_at: string;
}

export interface Participant {
    id: number;
    room_id: number;
    name: string;
    session_id: string;
    created_at: string;
    updated_at: string;
}

export interface Vote {
    id: number;
    room_id: number;
    participant_id: number;
    value: number;
    created_at: string;
    updated_at: string;
}

export interface Message {
    id: number;
    room_id: number;
    participant_id: number;
    content: string;
    created_at: string;
    updated_at: string;
    participant?: Participant;
}

export interface NavItem {
    title: string;
    href: string;
    icon: any;
}

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: {
        user: User;
    };
    room: Room;
    participants: Participant[];
    votes: Vote[];
    messages: Message[];
};
