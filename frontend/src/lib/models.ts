// DB models, transcripted from api/src/models.rs
// also other stuff

export interface User {
  id: number;
  role: string;
  username: string;
  created_at: string;
}

export interface UserLoginData {
  id: number;
  role: string;
  password_hash: string;
}

export interface Category {
  id: number;
  slug: string;
  name: string;
}

export interface Cup {
  id: number;
  slug: string;
  name: string;
}

export interface Track {
  id: number;
  cup_id: number;
  slug: string;
  name: string;
}

export interface Record {
  id: number;
  user_id: number;
  track_id: number;
  category_id: number;
  flap: boolean;
  lap1: number | null;
  lap2: number | null;
  lap3: number | null;
  time_ms: number;
  proof: string;
  submitted_at: string;
}

////

export interface TrackLeaderboard {
  track: Track;
  records: Record[];
}

export interface ErrorBody {
  code: number;
  msg: string;
}