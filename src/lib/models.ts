export type PremiumTier = "bronze" | "silver" | "gold" | "none";

export type Gender = "woman" | "man" | "non-binary" | "prefer_not_to_say";

export interface User {
  _id?: string;
  name: string;
  email: string;
  passwordHash?: string;
  gender: Gender;
  age?: number;
  location?: {
    coordinates: [number, number]; // [lng, lat]
    city?: string;
    country?: string;
  };
  photos: string[];
  bio?: string;
  hobbies?: string[];
  intentions?: string;
  preferences?: Preference;
  personalityAnswers?: Record<string, string>;
  premiumTier: PremiumTier;
  createdAt?: string;
  updatedAt?: string;
}

export interface Preference {
  preferredGender: "women" | "men" | "all" | "concierge";
  ageRange?: [number, number];
  distanceMiles?: number;
  relationshipType?: string;
  filtersExtra?: Record<string, string | boolean | number>;
}

export interface Like {
  _id?: string;
  likedBy: string; // user id
  likedUser: string;
  createdAt?: string;
}

export interface Match {
  _id?: string;
  users: [string, string]; // user IDs
  createdAt?: string;
  lastMessageAt?: string;
}

export interface Message {
  _id?: string;
  matchId: string;
  senderId: string;
  content: string;
  mediaUrl?: string;
  createdAt?: string;
}

