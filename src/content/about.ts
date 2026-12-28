import type { IconType } from "react-icons";
import {
  PiAirplaneTilt,
  PiFlagCheckered,
  PiGraduationCap,
  PiMountains,
  PiMusicNotes,
  PiSoccerBall,
  PiUsersThree,
} from "react-icons/pi";

export interface InfoEntry {
  icon: IconType;
  title: string;
  text: string;
  detail?: string;
}

export const about = {
  title: "From Lagos to Lublin",
  story:
    "I started out in Lagos in 2018, testing apps before they reached customers. Computer science brought me to Lublin, where I earned my degree and co-founded my first startup. Today I run a marketplace for the country where it all began.",
};

export const education: InfoEntry[] = [
  {
    icon: PiGraduationCap,
    title: "University of Economics and Innovation",
    text: "Bachelor of Science, Computer Science",
    detail: "2021 - 2025 · Lublin, Poland",
  },
];

export const likes: InfoEntry[] = [
  { icon: PiFlagCheckered, title: "Formula 1", text: "Ferrari is my team." },
  { icon: PiMusicNotes, title: "Music", text: "Afrobeats, amapiano, R&B and most things in between." },
  { icon: PiAirplaneTilt, title: "Travel", text: "Seeing new places." },
  { icon: PiMountains, title: "Mountains", text: "My most recent love." },
  { icon: PiUsersThree, title: "Friends", text: "Catching up, sharing stories and switching off from work together." },
  { icon: PiSoccerBall, title: "Football", text: "Just a bit." },
];
