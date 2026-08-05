export type Area = "mapo" | "seongsu" | "gangnam" | "seodaemun";

export type Duration = 1 | 3 | 6;

export interface Neighbourhood {
  labelEn: string;
  labelKo: string;
}

export const NEIGHBOURHOODS: Record<Area, Neighbourhood> = {
  mapo: { labelEn: "Mapo-gu", labelKo: "마포구" },
  seongsu: { labelEn: "Seongsu", labelKo: "성수동" },
  gangnam: { labelEn: "Gangnam-gu", labelKo: "강남구" },
  seodaemun: { labelEn: "Seodaemun-gu", labelKo: "서대문구" },
};

export interface AirportRoute {
  from: string;
  method: string;
  directions: string;
  totalTime: string;
}

export interface Listing {
  id: string;
  name: string;
  area: Area;
  /** TODO(nathan): replace with a real one-liner from lived experience, per SPEC.md "Open items for Nathan". */
  oneLiner: string;
  monthlyRateKrw: number;
  /** Absent (not 0) where a listing has no separate maintenance line — e.g. Hoppin's real utilities-included model. */
  maintenanceFeeKrw?: number;
  maintenanceFeeExplanation?: string;
  minStayMonths: Duration;
  address: {
    en: string;
    ko: string;
  };
  station: {
    name: string;
    lines: string[];
    walkMinutes: number;
    exit?: string;
  };
  /** Facts distinguishing an actual property — omitted for the fictional listings. */
  amenities?: string[];
  /**
   * Real, verified directions only. Empty rather than invented for the fictional
   * listings — a wrong bus number reads as carelessness, an absent field reads
   * as unfinished demo data. See SPEC-v3.md item 4.
   */
  airportArrival?: AirportRoute[];
  beforeYouBook: {
    guarantorRequired: boolean;
    arcRequired: boolean;
    coworkingMembershipIncluded: boolean;
    /** Named shared spaces available without membership — populated for real listings only. */
    coworkingAvailableSpaces?: string;
    luggageStorageAvailable: boolean;
    /** Absent where check-in/out times aren't verified — omit the row rather than show an unconfirmed placeholder. */
    checkInTime?: string;
    checkOutTime?: string;
  };
}

// Fictional listings use uniform, invented check-in/out times and policy
// answers — there's no real property behind them to look up. The one real
// listing below carries its own (confirmed, or still-omitted) values instead.
const FICTIONAL_BEFORE_YOU_BOOK = {
  guarantorRequired: false,
  arcRequired: false,
  coworkingMembershipIncluded: false,
  luggageStorageAvailable: true,
  checkInTime: "3:00 PM",
  checkOutTime: "11:00 AM",
} as const;

// Real, per Hoppin's own booking/coliving pages.
// not building-specific per the source pages cited in SPEC-v3.md.
const REAL_COWORKING_SPACES =
  "B1F Focus Room, B1F Lounge and 1F Lounge/Kitchen";

export const listings: Listing[] = [
  {
    id: "mapo-corner-studio",
    name: "Hoppin Corner Studio",
    area: "mapo",
    oneLiner: "Quiet residential corner, ten minutes from the Han River.",
    monthlyRateKrw: 720000,
    maintenanceFeeKrw: 65000,
    maintenanceFeeExplanation:
      "Covers building cleaning, high-speed internet, and common-area utilities",
    minStayMonths: 1,
    address: {
      en: "48 World Cup-ro, Mapo-gu, Seoul",
      ko: "서울특별시 마포구 월드컵로 48",
    },
    station: { name: "Mangwon", lines: ["6"], walkMinutes: 6 },
    beforeYouBook: { ...FICTIONAL_BEFORE_YOU_BOOK },
  },
  {
    id: "mapo-riverside-flat",
    name: "Hoppin Riverside Flat",
    area: "mapo",
    oneLiner: "Creative district, walkable to Hongdae nightlife.",
    monthlyRateKrw: 850000,
    maintenanceFeeKrw: 80000,
    maintenanceFeeExplanation:
      "Covers building cleaning, high-speed internet, and common-area utilities",
    minStayMonths: 3,
    address: {
      en: "12 Yanghwa-ro, Mapo-gu, Seoul",
      ko: "서울특별시 마포구 양화로 12",
    },
    station: {
      name: "Hongik Univ.",
      lines: ["2", "Gyeongui-Jungang"],
      walkMinutes: 8,
    },
    beforeYouBook: { ...FICTIONAL_BEFORE_YOU_BOOK },
  },
  {
    id: "seongsu-warehouse-loft",
    name: "Hoppin Warehouse Loft",
    area: "seongsu",
    oneLiner: "Converted-warehouse district, cafes and studios on every block.",
    monthlyRateKrw: 950000,
    maintenanceFeeKrw: 90000,
    maintenanceFeeExplanation:
      "Covers building security, high-speed internet, and lobby/common-area upkeep",
    minStayMonths: 1,
    address: {
      en: "17 Yeonmujang-gil, Seongdong-gu, Seoul",
      ko: "서울특별시 성동구 연무장길 17",
    },
    station: { name: "Seongsu", lines: ["2"], walkMinutes: 5 },
    beforeYouBook: { ...FICTIONAL_BEFORE_YOU_BOOK },
  },
  {
    id: "seongsu-garden-nest",
    name: "Hoppin Garden Nest",
    area: "seongsu",
    oneLiner: "Converted-warehouse district, cafes and studios on every block.",
    monthlyRateKrw: 1050000,
    maintenanceFeeKrw: 100000,
    maintenanceFeeExplanation:
      "Covers building security, high-speed internet, and lobby/common-area upkeep",
    minStayMonths: 3,
    address: {
      en: "29 Wangsimni-ro, Seongdong-gu, Seoul",
      ko: "서울특별시 성동구 왕십리로 29",
    },
    station: { name: "Ttukseom", lines: ["2"], walkMinutes: 7 },
    beforeYouBook: { ...FICTIONAL_BEFORE_YOU_BOOK },
  },
  {
    id: "gangnam-tower-suite",
    name: "Hoppin Tower Suite",
    area: "gangnam",
    oneLiner:
      "Business district energy, subway to everywhere in under 30 minutes.",
    monthlyRateKrw: 1200000,
    maintenanceFeeKrw: 120000,
    maintenanceFeeExplanation:
      "Covers building security, concierge desk, high-speed internet, and gym access",
    minStayMonths: 3,
    address: {
      en: "156 Teheran-ro, Gangnam-gu, Seoul",
      ko: "서울특별시 강남구 테헤란로 156",
    },
    station: { name: "Seolleung", lines: ["2", "Bundang"], walkMinutes: 3 },
    beforeYouBook: { ...FICTIONAL_BEFORE_YOU_BOOK },
  },
  {
    id: "gangnam-executive-corner",
    name: "Hoppin Executive Corner",
    area: "gangnam",
    oneLiner:
      "Business district energy, subway to everywhere in under 30 minutes.",
    monthlyRateKrw: 1350000,
    maintenanceFeeKrw: 130000,
    maintenanceFeeExplanation:
      "Covers building security, concierge desk, high-speed internet, and gym access",
    minStayMonths: 6,
    address: {
      en: "402 Gangnam-daero, Gangnam-gu, Seoul",
      ko: "서울특별시 강남구 강남대로 402",
    },
    station: { name: "Gangnam", lines: ["2", "Shinbundang"], walkMinutes: 5 },
    beforeYouBook: { ...FICTIONAL_BEFORE_YOU_BOOK },
  },
  {
    id: "seodaemun-hoppin-house",
    name: "Hoppin House",
    area: "seodaemun",
    // Hoppin publishes a second "Yeonnam" property page, but every booking path on
    // their site — including the link on the Yeonnam page itself — resolves to this
    // property. Modelled the one bookable listing, not the page count. See DECISIONS.md.
    oneLiner:
      "The real Hoppin House — steps from Hongdae's university and nightlife district.",
    // TODO(nathan): placeholder monthly rate — replace with the real Single/Queen Room coliving fee.
    monthlyRateKrw: 850000,
    // No 관리비 row for this listing — Hoppin's model has no separate maintenance
    // line (utilities are bundled into the coliving fee). Omitted, not ₩0.
    minStayMonths: 1,
    address: {
      en: "7-10 Yeonhui-ro 2-an-gil, Seodaemun-gu, Seoul (03784)",
      ko: "서울 서대문구 연희로2안길 7-10",
    },
    // Hoppin's own pages give both "Hongdae Station, Exit 4" and "Hongik
    // University Station" for this property — same physical station, two
    // labels they use themselves. Modelled as one station name plus an exit
    // number. Walk time (15 min) matches the verified airport-directions figure.
    station: {
      name: "Hongik University Station",
      lines: ["2", "Gyeongui-Jungang", "AREX"],
      walkMinutes: 15,
      exit: "4",
    },
    amenities: [
      "Single Room or Queen Room",
      "Furnished room with desk and chair, wardrobe",
      "A/C and wifi",
      "Two lounges, two kitchens",
      "Washer and dryer",
      "Floor heating (ondol)",
      "Utility fees included",
    ],
    airportArrival: [
      {
        from: "Incheon",
        method: "By train",
        directions: "Airport Railroad → Hongik University Station, 15 min walk",
        totalTime: "approx. 1 hour total",
      },
      {
        from: "Incheon",
        method: "By bus",
        directions:
          "Airport bus 6011 → Yeonhui 104 Gojiapguseongsan Hall, 10 min walk",
        totalTime: "approx. 1 hr 15 min total",
      },
      {
        from: "Gimpo",
        method: "By train",
        directions: "Airport Railroad → Hongik University Station, 15 min walk",
        totalTime: "approx. 40 min total",
      },
    ],
    beforeYouBook: {
      // Confirmed against Hoppin's real FAQ (verified 5 Aug 2026) — no longer a guess.
      guarantorRequired: false,
      arcRequired: false,
      coworkingMembershipIncluded: false,
      coworkingAvailableSpaces: REAL_COWORKING_SPACES,
      luggageStorageAvailable: true,
      // Check-in/check-out times are behind an FAQ accordion not yet opened —
      // omitted rather than shown as an unverified guess. See DECISIONS.md.
    },
  },
];
