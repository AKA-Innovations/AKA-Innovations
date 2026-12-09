export interface FarmFaqItem {
  q: string;
  a: string;
}

export const FARM_FAQS: FarmFaqItem[] = [
  {
    q: "How does Farm Mitra differ from general ledger apps like Khatabook?",
    a: "General ledger apps track flat rupee debits and credits. Farm Mitra is tailored for agricultural billing: it computes Bigha × Rate per Bigha (Water, Tractor, Spray, Seeds, Labor), tags jobs to a Crop and Village, supports Hinglish voice input, and settles oldest pending entries first via FIFO allocation.",
  },
  {
    q: "Which regions, units, languages, and licensing model does Farm Mitra support?",
    a: "Farm Mitra supports INR (₹), Bigha area calculations common across Uttar Pradesh and North India, Hindi, Hinglish, and English UI, and free Android APK / PWA setup with optional custom co-op or multi-operator cloud deployment via AKA Innovations.",
  },
  {
    q: "Does Farm Mitra support multi-device syncing and local backup?",
    a: "Yes. Log in with your phone number and 4-digit PIN on both the Android APK and Web PWA. Records save locally in IndexedDB/SQLite when offline and batch-sync automatically across your devices when internet connectivity returns.",
  },
  {
    q: "Where can I download the Android APK or get support?",
    a: "Download FarmMitra-v1.5.0.apk directly on this page for Android 8.0+ devices, or email admin@akainnovations.com for installation assistance or custom village co-op rollouts.",
  },
];
