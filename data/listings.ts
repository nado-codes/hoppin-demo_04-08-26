export type Area = "mapo" | "seongsu" | "gangnam";

export type Duration = 1 | 3 | 6;

export interface Neighbourhood {
  labelEn: string;
  labelKo: string;
}

export const NEIGHBOURHOODS: Record<Area, Neighbourhood> = {
  mapo: { labelEn: "Mapo-gu", labelKo: "마포구" },
  seongsu: { labelEn: "Seongsu", labelKo: "성수동" },
  gangnam: { labelEn: "Gangnam-gu", labelKo: "강남구" },
};

export interface Listing {
  id: string;
  name: string;
  area: Area;
  /** TODO(nathan): replace with a real one-liner from lived experience, per SPEC.md "Open items for Nathan". */
  oneLiner: string;
  monthlyRateKrw: number;
  deposit: {
    amountKrw: number;
    refundTiming: string;
  };
  maintenanceFeeKrw: number;
  maintenanceFeeExplanation: string;
  minStayMonths: Duration;
  utilities: {
    included: boolean;
    notes: string;
  };
  address: {
    en: string;
    ko: string;
  };
  station: {
    name: string;
    lines: string[];
    walkMinutes: number;
  };
  beforeYouBook: {
    passportRequired: true;
    arcRequired: false;
    koreanPhoneRequired: false;
    /** TODO(nathan): confirm per listing — spec's guess, not verified. */
    foreignCardsAccepted: boolean;
    /** TODO(nathan): replace with the thing genuinely missing when you booked in Seoul, per SPEC.md "Open items for Nathan". */
    whatToBring: string[];
  };
}

export const listings: Listing[] = [
  {
    id: "mapo-hongdae-house",
    name: "Hoppin House Mapo",
    area: "mapo",
    oneLiner: "Creative district, walkable to Hongdae nightlife.",
    monthlyRateKrw: 780000,
    deposit: { amountKrw: 500000, refundTiming: "Refunded within 7 days of move-out, subject to condition check" },
    maintenanceFeeKrw: 70000,
    maintenanceFeeExplanation: "Covers building cleaning, high-speed internet, and common-area utilities",
    minStayMonths: 1,
    utilities: { included: false, notes: "Electricity and gas billed separately based on usage" },
    address: { en: "23 Wausan-ro, Mapo-gu, Seoul", ko: "서울특별시 마포구 와우산로 23" },
    station: { name: "Hapjeong", lines: ["2", "6"], walkMinutes: 4 },
    beforeYouBook: {
      passportRequired: true,
      arcRequired: false,
      koreanPhoneRequired: false,
      foreignCardsAccepted: true,
      whatToBring: ["Passport", "Printed or digital proof of booking", "Cash for the deposit (card also accepted)"],
    },
  },
  {
    id: "mapo-corner-studio",
    name: "Hoppin Corner Studio",
    area: "mapo",
    oneLiner: "Quiet residential corner, ten minutes from the Han River.",
    monthlyRateKrw: 720000,
    deposit: { amountKrw: 450000, refundTiming: "Refunded within 7 days of move-out, subject to condition check" },
    maintenanceFeeKrw: 65000,
    maintenanceFeeExplanation: "Covers building cleaning, high-speed internet, and common-area utilities",
    minStayMonths: 1,
    utilities: { included: false, notes: "Electricity and gas billed separately based on usage" },
    address: { en: "48 World Cup-ro, Mapo-gu, Seoul", ko: "서울특별시 마포구 월드컵로 48" },
    station: { name: "Mangwon", lines: ["6"], walkMinutes: 6 },
    beforeYouBook: {
      passportRequired: true,
      arcRequired: false,
      koreanPhoneRequired: false,
      foreignCardsAccepted: true,
      whatToBring: ["Passport", "Printed or digital proof of booking", "Cash for the deposit (card also accepted)"],
    },
  },
  {
    id: "mapo-riverside-flat",
    name: "Hoppin Riverside Flat",
    area: "mapo",
    oneLiner: "Creative district, walkable to Hongdae nightlife.",
    monthlyRateKrw: 850000,
    deposit: { amountKrw: 600000, refundTiming: "Refunded within 7 days of move-out, subject to condition check" },
    maintenanceFeeKrw: 80000,
    maintenanceFeeExplanation: "Covers building cleaning, high-speed internet, and common-area utilities",
    minStayMonths: 3,
    utilities: { included: true, notes: "Electricity, gas, and water included up to a fair-use cap" },
    address: { en: "12 Yanghwa-ro, Mapo-gu, Seoul", ko: "서울특별시 마포구 양화로 12" },
    station: { name: "Hongik Univ.", lines: ["2", "Gyeongui-Jungang"], walkMinutes: 8 },
    beforeYouBook: {
      passportRequired: true,
      arcRequired: false,
      koreanPhoneRequired: false,
      foreignCardsAccepted: false,
      whatToBring: ["Passport", "Printed or digital proof of booking", "Cash for the deposit (card also accepted)"],
    },
  },
  {
    id: "seongsu-warehouse-loft",
    name: "Hoppin Warehouse Loft",
    area: "seongsu",
    oneLiner: "Converted-warehouse district, cafes and studios on every block.",
    monthlyRateKrw: 950000,
    deposit: { amountKrw: 700000, refundTiming: "Refunded within 10 business days of move-out, subject to condition check" },
    maintenanceFeeKrw: 90000,
    maintenanceFeeExplanation: "Covers building security, high-speed internet, and lobby/common-area upkeep",
    minStayMonths: 1,
    utilities: { included: false, notes: "Electricity and gas billed separately based on usage" },
    address: { en: "17 Yeonmujang-gil, Seongdong-gu, Seoul", ko: "서울특별시 성동구 연무장길 17" },
    station: { name: "Seongsu", lines: ["2"], walkMinutes: 5 },
    beforeYouBook: {
      passportRequired: true,
      arcRequired: false,
      koreanPhoneRequired: false,
      foreignCardsAccepted: true,
      whatToBring: ["Passport", "Printed or digital proof of booking", "Cash for the deposit (card also accepted)"],
    },
  },
  {
    id: "seongsu-garden-nest",
    name: "Hoppin Garden Nest",
    area: "seongsu",
    oneLiner: "Converted-warehouse district, cafes and studios on every block.",
    monthlyRateKrw: 1050000,
    deposit: { amountKrw: 800000, refundTiming: "Refunded within 10 business days of move-out, subject to condition check" },
    maintenanceFeeKrw: 100000,
    maintenanceFeeExplanation: "Covers building security, high-speed internet, and lobby/common-area upkeep",
    minStayMonths: 3,
    utilities: { included: true, notes: "Electricity, gas, and water included up to a fair-use cap" },
    address: { en: "29 Wangsimni-ro, Seongdong-gu, Seoul", ko: "서울특별시 성동구 왕십리로 29" },
    station: { name: "Ttukseom", lines: ["2"], walkMinutes: 7 },
    beforeYouBook: {
      passportRequired: true,
      arcRequired: false,
      koreanPhoneRequired: false,
      foreignCardsAccepted: true,
      whatToBring: ["Passport", "Printed or digital proof of booking", "Cash for the deposit (card also accepted)"],
    },
  },
  {
    id: "seongsu-quiet-flat",
    name: "Hoppin Quiet Flat",
    area: "seongsu",
    oneLiner: "Converted-warehouse district, cafes and studios on every block.",
    monthlyRateKrw: 890000,
    deposit: { amountKrw: 650000, refundTiming: "Refunded within 10 business days of move-out, subject to condition check" },
    maintenanceFeeKrw: 75000,
    maintenanceFeeExplanation: "Covers building security, high-speed internet, and lobby/common-area upkeep",
    minStayMonths: 6,
    utilities: { included: false, notes: "Electricity and gas billed separately based on usage" },
    address: { en: "5 Seongsuil-ro, Seongdong-gu, Seoul", ko: "서울특별시 성동구 성수일로 5" },
    station: { name: "Seongsu", lines: ["2"], walkMinutes: 10 },
    beforeYouBook: {
      passportRequired: true,
      arcRequired: false,
      koreanPhoneRequired: false,
      foreignCardsAccepted: false,
      whatToBring: ["Passport", "Printed or digital proof of booking", "Cash for the deposit (card also accepted)"],
    },
  },
  {
    id: "gangnam-tower-suite",
    name: "Hoppin Tower Suite",
    area: "gangnam",
    oneLiner: "Business district energy, subway to everywhere in under 30 minutes.",
    monthlyRateKrw: 1200000,
    deposit: { amountKrw: 1000000, refundTiming: "Refunded within 14 business days of move-out, subject to condition check" },
    maintenanceFeeKrw: 120000,
    maintenanceFeeExplanation: "Covers building security, concierge desk, high-speed internet, and gym access",
    minStayMonths: 3,
    utilities: { included: false, notes: "Electricity and gas billed separately based on usage" },
    address: { en: "156 Teheran-ro, Gangnam-gu, Seoul", ko: "서울특별시 강남구 테헤란로 156" },
    station: { name: "Seolleung", lines: ["2", "Bundang"], walkMinutes: 3 },
    beforeYouBook: {
      passportRequired: true,
      arcRequired: false,
      koreanPhoneRequired: false,
      foreignCardsAccepted: true,
      whatToBring: ["Passport", "Printed or digital proof of booking", "Cash for the deposit (card also accepted)"],
    },
  },
  {
    id: "gangnam-executive-corner",
    name: "Hoppin Executive Corner",
    area: "gangnam",
    oneLiner: "Business district energy, subway to everywhere in under 30 minutes.",
    monthlyRateKrw: 1350000,
    deposit: { amountKrw: 1100000, refundTiming: "Refunded within 14 business days of move-out, subject to condition check" },
    maintenanceFeeKrw: 130000,
    maintenanceFeeExplanation: "Covers building security, concierge desk, high-speed internet, and gym access",
    minStayMonths: 6,
    utilities: { included: true, notes: "Electricity, gas, and water included up to a fair-use cap" },
    address: { en: "402 Gangnam-daero, Gangnam-gu, Seoul", ko: "서울특별시 강남구 강남대로 402" },
    station: { name: "Gangnam", lines: ["2", "Shinbundang"], walkMinutes: 5 },
    beforeYouBook: {
      passportRequired: true,
      arcRequired: false,
      koreanPhoneRequired: false,
      foreignCardsAccepted: true,
      whatToBring: ["Passport", "Printed or digital proof of booking", "Cash for the deposit (card also accepted)"],
    },
  },
];
