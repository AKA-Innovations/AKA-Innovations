export interface FarmFaqItem {
  q: string;
  a: string;
}

export const FARM_FAQS: FarmFaqItem[] = [
  {
    q: "How is Farm Mitra better than Khatabook for farmers and agri-contractors?",
    a: "Khatabook only stores flat rupee credits. Farm Mitra automatically calculates Bigha × Rate per Bigha (for Water, Tractor, Spray, Seeds, Labor), tags every job to a Crop and Village, supports Hinglish voice entries, and settles oldest unpaid jobs first using FIFO allocation.",
  },
  {
    q: "Does Farm Mitra support multi-device syncing across phones and web?",
    a: "Yes. Log in with your phone number and 4-digit PIN on both the Android APK and Web PWA. Any entry saved offline in remote fields queues locally and automatically batch-syncs across your owner phone, tablet, or field devices as soon as connectivity returns.",
  },
  {
    q: "Where can I download the official Farm Mitra Android APK?",
    a: "You can download the verified FarmMitra-v1.5.0.apk directly from this page using the Download Android APK button, install it on Android 8.0+ devices, and start recording farmer accounts right away.",
  },
  {
    q: "Can Farm Mitra run completely offline without mobile internet?",
    a: "Yes. Both the Web PWA (IndexedDB) and Android app store all farmers, Bigha entries, and payments locally on the device so zero-network village areas never slow down billing.",
  },
];
