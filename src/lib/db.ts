// Mock database for the purpose of the demonstration
// In a real app, this would be a MySQL database accessed via parameterized queries.

export interface Account {
  cardNumber: string;
  pin: string; // Plain text for mock, hashed in reality
  fullName: string;
  balance: number;
  attempts: number;
  isLocked: boolean;
  activeOtp?: string;
}

// Global mutable state for demo purposes (resets on server restart)
const mockAccounts: Account[] = [
  {
    cardNumber: "1234567812345678",
    pin: "1234",
    fullName: "Alex Johnson",
    balance: 5420.50,
    attempts: 0,
    isLocked: false,
  },
  {
    cardNumber: "9876543298765432",
    pin: "9999",
    fullName: "Sam Smith",
    balance: 12500.00,
    attempts: 0,
    isLocked: false,
  },
  {
    cardNumber: "1111222233334444",
    pin: "0000",
    fullName: "Taylor Reed",
    balance: 100.00,
    attempts: 3,
    isLocked: true, // Example locked account
  }
];

export async function findAccount(cardNumber: string): Promise<Account | undefined> {
  // Simulating parameterized query "SELECT * FROM accounts WHERE cardNumber = ?"
  return mockAccounts.find(a => a.cardNumber === cardNumber);
}

export async function updateAccount(cardNumber: string, updates: Partial<Account>): Promise<void> {
  const index = mockAccounts.findIndex(a => a.cardNumber === cardNumber);
  if (index !== -1) {
    mockAccounts[index] = { ...mockAccounts[index], ...updates };
  }
}

// Global session store (simulated)
export const sessions = new Map<string, { cardNumber: string; expires: number }>();