import {
  IconIPO,
  IconCorpActions,
  IconCalendar,
  IconKYC,
  IconPlans,
  IconShield,
  IconCalc,
  IconDoc,
  IconInfo,
  IconPhone,
  IconTrash,
  IconMenu1,
  Filter1,
  IconComplaintBoard,
  IconDisclaimer,
  IconDisclosure,
  IconRefundPolicy,
  IconCareer,
  IconMore,          // ⬅️ NEW
} from "./MenuIcons";

export const MENU_ITEMS = [
  { key: "ipo", label: "IPO Analytics", Icon: IconIPO },
  { key: "corp_actions", label: "Corporate Actions", Icon: IconCorpActions },
  { key: "corp_calendar", label: "Corporate Calendar", Icon: IconCalendar },
  { key: "kyc", label: "KYC", Icon: IconKYC },
  { key: "plans", label: "Plans", Icon: IconPlans },

  { key: "investor_charter", label: "Investor Charter", Icon: IconShield },
  { key: "complaint_board", label: "Complaint Board", Icon: IconComplaintBoard },
  { key: "disclaimer", label: "Disclaimer", Icon: IconDisclaimer },

  { key: "more", label: "More", Icon: IconMore },

  { key: "disclosure", label: "Disclosure", Icon: IconDisclosure },
  { key: "refund_policy", label: "Refund Policy", Icon: IconRefundPolicy },
  { key: "career", label: "Career", Icon: IconCareer },

  { key: "calculator", label: "Calculator", Icon: IconCalc },
  { key: "terms", label: "Terms & Conditions", Icon: IconDoc },
  { key: "about", label: "About Us", Icon: IconInfo },
  { key: "contact", label: "Contact Us", Icon: IconPhone },
  { key: "grievance", label: "Grievance Redressal", Icon: IconMenu1 },
  { key: "chatbot", label: "Chatbot", Icon: Filter1 },

  { key: "delete", label: "Delete Account", Icon: IconTrash, danger: true },
];

export const MORE_CHILD_KEYS = ["disclosure", "refund_policy", "career"];

export const MENU_TO_TAB = {
  ipo: "Home",
  corp_actions: "Market",
  corp_calendar: "Market",
  kyc: "Portfolio",
  plans: "Profile",

  investor_charter: "Profile",
  complaint_board: "Profile",
  disclaimer: "Profile",

  disclosure: "Profile",
  refund_policy: "Profile",
  career: "Profile",

  calculator: "Profile",
  terms: "Profile",
  about: "Profile",
  contact: "Profile",
  grievance: "Profile",
  chatbot: "Profile",
  delete: "Profile",
};
