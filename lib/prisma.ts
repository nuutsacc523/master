// Simple in-memory storage fallback when Prisma is unavailable
interface WaitlistEntry {
  handle: string;
  createdAt: Date;
}

let memoryStorage: WaitlistEntry[] = [];

export const db = {
  waitlistEntry: {
    create: async (data: { data: { handle: string } }) => {
      // Try localStorage first (client-side)
      if (typeof window !== 'undefined') {
        const existing = JSON.parse(localStorage.getItem('bonk-waitlist') || '[]');
        
        // Check if handle already exists
        const existingEntry = existing.find((entry: WaitlistEntry) => entry.handle === data.data.handle);
        if (existingEntry) {
          throw { code: 'P2002', message: 'Handle already exists' };
        }
        
        const newEntry = { handle: data.data.handle, createdAt: new Date() };
        existing.push(newEntry);
        localStorage.setItem('bonk-waitlist', JSON.stringify(existing));
        return newEntry;
      }
      
      // Fallback to memory storage (server-side)
      const existingEntry = memoryStorage.find(entry => entry.handle === data.data.handle);
      if (existingEntry) {
        throw { code: 'P2002', message: 'Handle already exists' };
      }
      
      const newEntry = { handle: data.data.handle, createdAt: new Date() };
      memoryStorage.push(newEntry);
      return newEntry;
    },
    findUnique: async (query: { where: { handle: string } }) => {
      // Try localStorage first (client-side)
      if (typeof window !== 'undefined') {
        const existing = JSON.parse(localStorage.getItem('bonk-waitlist') || '[]');
        return existing.find((entry: WaitlistEntry) => entry.handle === query.where.handle) || null;
      }
      
      // Fallback to memory storage (server-side)
      return memoryStorage.find(entry => entry.handle === query.where.handle) || null;
    },
    count: async () => {
      // Try localStorage first (client-side)
      if (typeof window !== 'undefined') {
        const existing = JSON.parse(localStorage.getItem('bonk-waitlist') || '[]');
        return existing.length;
      }
      
      // Fallback to memory storage (server-side)
      return memoryStorage.length;
    }
  }
};