/**
 * =========================================================================
 * ملف بيانات وتفاصيل دعوة الزفاف (بيانات العروسين فريدة ومازن)
 * INVITATION CONFIGURATION FILE
 * =========================================================================
 */

export const INVITATION_DATA = {
  // 📸 قسم الصور
  images: {
    // صورة العروسين
    couple: "/pic1.jpg",
    // صور معرض الصور (3 صور معروضة)
    gallery1: "/pic1.jpg",
    gallery2: "/pic2.jpg",
    gallery3: "/pic3.jpg",
    // صورة الأطفال في أسفل الدعوة
    children: "/children.png",
    // صورة الظرف الملكي (شاشة البداية)
    envelope: "/envelope.png",
    // صورة الستارة المخملية (أعلى البطاقة)
    curtain: "/curtain.png",
    // صورة باقة الورد (أعلى اليمين)
    bouquet: "/bouquet.png",
    // صورة الحمامة الطائرة
    dove: "/dove.png",
  },

  // ترويسة الغلاف والظرف
  envelopeHeader: "WE ARE GETTING ENGAGED",

  // الاسمان بالخط الإنجليزي المائل
  scriptNames: "Rami & Layla",

  // ترويسة الدعوة
  headerTitleEn: "THE ENGAGEMENT OF OUR CHILDREN",
  headerTitleAr: "حفل خطوبة مبارك",

  // بيانات العريس
  groom: {
    name: "Rami",
    nameAr: "رامي",
    subtitle: "GROOM",
  },

  // بيانات العروس
  bride: {
    name: "Layla",
    nameAr: "ليلى",
    subtitle: "BRIDE",
  },

  // عبارة الدعوة الترحيبية بالإنجليزية
  welcomeMessage: "We would love to have you with us as we celebrate the beginning of our forever.",

  // معرض الصور (3 صور: pic1, pic2, pic3)
  gallery: {
    title: "PHOTO GALLERY",
    photos: [
      { id: 1, src: "/pic1.jpg", fallback: "/images/pic1.jpg", alt: "Rami & Layla" },
      { id: 2, src: "/pic2.jpg", fallback: "/images/pic2.jpg", alt: "Rami & Layla" },
      { id: 3, src: "/pic3.jpg", fallback: "/images/pic3.jpg", alt: "Rami & Layla" },
    ],
    photoMainPortrait: "/pic1.jpg",
  },

  // تفاصيل الموعد والوقت (العد التنازلي)
  schedule: {
    headingEn: "THE ENGAGEMENT PARTY WILL TAKE PLACE AT:",
    timeDisplay: "6:30 PM",
    dateDayName: "TUESDAY",
    dateDayNameAr: "الثلاثاء",
    dateDayNumber: "22",
    dateMonthYear: "DECEMBER 2026",
    dateMonthYearAr: "ديسمبر ٢٠٢٦",
    targetDateTime: "2026-12-22T18:30:00",
  },

  // تفاصيل المكان وخريطة الموقع
  location: {
    title: "LOCATION",
    venueName: "Arkan Hall at El Safwa Club",
    venueNameAr: "Arkan Hall at El Safwa Club",
    address: "",
    addressAr: "",
    mapUrl: "https://maps.google.com/?q=30.286339,31.733053",
    googleMapsUrl: "https://maps.google.com/?q=30.286339,31.733053",
    mapEmbedIframe: "https://www.google.com/maps?q=30.286339,31.733053&output=embed",
  },

  // تأكيد الحضور ورسائل التهنئة للعروسين (RSVP)
  rsvp: {
    title: "RSVP",
    subtitle: "PLEASE CONFIRM YOUR ATTENDANCE",
    namePlaceholder: "Your Full Name",
    messagePlaceholder: "Leave a warm message for Rami & Layla...",
    submitText: "CONFIRM RSVP",
    successHeading: "THANK YOU!",
    successMessage: "Your attendance response has been received with love for Rami & Layla ❤️",
  },

  // مسار ملف الموسيقى الرومانسية
  audioTrack: "/song.mp3",
};