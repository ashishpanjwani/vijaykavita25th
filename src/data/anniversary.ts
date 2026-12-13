export interface EventDetails {
  id: "gala" | "satsang";
  tabLabelDesktop: string;
  tabLabelMobile: string;
  dateBadgeDesktop: string;
  dateBadgeMobile: string;
  time: string;
  title: string;
  description: string;
  highlightLeader?: string;
  descriptionSuffix?: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
}

export interface MilestoneBeat {
  number: string;
  titleDesktop: string;
  titleMobile: string;
  descriptionDesktop: string;
  descriptionMobile: string;
  highlighted?: boolean;
}

export interface BlessingEntry {
  id: string;
  author: string;
  message: string;
  isUserAdded?: boolean;
}

export interface HostGroup {
  index: string;
  names: string;
  isExtendedFamily?: boolean;
}

export const EVENT_TARGET_ISO = "2026-12-28T20:00:00+05:30";
export const RSVP_WHATSAPP_NUMBER = "919575320465";

export const SCHEDULE_EVENTS: EventDetails[] = [
  {
    id: "gala",
    tabLabelDesktop: "28 Dec · Gala",
    tabLabelMobile: "28 Dec",
    dateBadgeDesktop: "Monday, 28 Dec 2026",
    dateBadgeMobile: "Mon, 28 Dec 2026",
    time: "8:00 PM ONWARDS",
    title: "25th Anniversary Gala",
    description:
      "We warmly invite you to join us in celebrating Vijay & Kavita. Dinner, music & celebrations to follow.",
    venueName: "Shree Abhivadhya, Banquet Hall",
    venueAddress: "Indu Imperial, Behind High Court, Bilaspur, Chhattisgarh",
    mapsUrl: "https://maps.app.goo.gl/uMpTVzgnELTw1ua86",
  },
  {
    id: "satsang",
    tabLabelDesktop: "29 Dec · Satsang",
    tabLabelMobile: "29 Dec",
    dateBadgeDesktop: "Tuesday, 29 Dec 2026",
    dateBadgeMobile: "Tue, 29 Dec 2026",
    time: "10:00 PM ONWARDS",
    title: "Chaliha Sahib Satsang",
    description: "In gratitude & seeking blessings for Vijay & Kavita, led by ",
    highlightLeader: "Sant Shri Sai Laldas Ji",
    descriptionSuffix: ". Followed by Aarti & Prasad.",
    venueName: "Shri Sindhu Amardham Ashram",
    venueAddress: "Main Road, Chakarbhata, Bilaspur",
    mapsUrl: "https://maps.app.goo.gl/CZAD1NkhCEQxwRLf9",
  },
];

export const MILESTONE_BEATS: MilestoneBeat[] = [
  {
    number: "2001",
    titleDesktop: "Day One",
    titleMobile: "Day One",
    descriptionDesktop: "Two families united with blessings and lifelong promises.",
    descriptionMobile: "Two families united with blessings.",
  },
  {
    number: "9,125",
    titleDesktop: "Mornings Together",
    titleMobile: "Mornings",
    descriptionDesktop:
      "Countless cups of chai, shared laughter, and unwavering partnership.",
    descriptionMobile: "Chai, laughter & partnership.",
  },
  {
    number: "02",
    titleDesktop: "Nights of Joy",
    titleMobile: "Nights",
    descriptionDesktop:
      "A vibrant banquet gala on the 28th, followed by sacred Satsang on the 29th.",
    descriptionMobile: "Gala night & sacred Satsang.",
  },
  {
    number: "2026",
    titleDesktop: "Still Not Tired!",
    titleMobile: "Still Strong",
    descriptionDesktop:
      "Celebrating 25 years of togetherness with everyone they love.",
    descriptionMobile: "Celebrating 25 years with you.",
    highlighted: true,
  },
];

export const INITIAL_BLESSINGS: BlessingEntry[] = [
  {
    id: "seed-1",
    author: "Arjundas & Nirmala Panjwani",
    message:
      "Jhulelal Ji aur Bhagwan ka aashirwad hamesha aap dono par bana rahe. 25 saal ka yeh pyara safar aise hi khushiyon, sehat aur muskurahat se bhara rahe!",
  },
  {
    id: "seed-2",
    author: "Sunil & Sunita Rohra",
    message:
      "Happy 25th Anniversary! Watching you two build a quarter century of love, laughter, and togetherness has been pure joy. Wishing you decades more of happiness!",
  },
];

export const HOST_GROUPS: HostGroup[] = [
  { index: "01", names: "Arjundas & Nirmala Panjwani" },
  { index: "02", names: "Rajesh & Sangeeta Panjwani" },
  { index: "03", names: "Sunil & Sunita Rohra" },
  {
    index: "04",
    names: "Ashish, Anjali, Ansh, Mahak, Mishthi, Vedansh, Sahil, and Sneha",
    isExtendedFamily: true,
  },
];
