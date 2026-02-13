export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: {
    address: string;
    venue: string;
    city: string;
    lat: number;
    lng: number;
  };
  imageUrl: string;
  category: string;
  price: number;
  trendingCount?: string;
  isLive?: boolean;
}

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  followers: string;
  following: number;
  eventsCount: number;
  links?: { label: string; url: string }[];
  isVerified?: boolean;
}

export interface FriendActivity {
  id: string;
  userId: string;
  eventId: string;
  lastActive: string;
  distance: string;
  isLive?: boolean;
}
