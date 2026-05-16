export interface TransactionUser {
    tgId: string;
    username: string;
    firstName: string;
    lastName: string;
    langCode: string;
    invitedBy: string | null;
    photoUrl: string | null;
    points: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Transaction {
    id: string;
    userId: string;
    amount: string;
    currency: string;
    metadata: null;
    createdAt: string;
    updatedAt: string;
    user: TransactionUser;
}