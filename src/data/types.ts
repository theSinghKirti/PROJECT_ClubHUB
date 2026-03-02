export interface Club {
  id: string;
  name: string;
  description: string;
  category: string;
  memberCount: number;
  logoEmoji: string;
  joinType: "open" | "approval";
  isJoined: boolean;
  adminName: string;
}

export interface Event {
  id: string;
  clubId: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  maxParticipants?: number;
  rsvpCount: number;
  isRsvped: boolean;
}

export interface Announcement {
  id: string;
  clubId: string;
  title: string;
  content: string;
  isPinned: boolean;
  createdAt: string;
  authorName: string;
}

export interface Category {
  id: string;
  label: string;
  emoji: string;
  color: string;
}
