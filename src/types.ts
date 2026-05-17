export interface Game {
  id: string;
  name: string;
  image: string;
  category: 'hots' | 'slots' | 'casino' | 'sports' | 'others';
  provider?: string;
  rtp?: number;
  description?: string;
}

export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  balance: number;
}
