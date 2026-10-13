import { AppLanguage } from '../store/devSlice';

export interface Translations {
  tabs: {
    home: string;
    bookings: string;
    prescriptions: string;
    profile: string;
  };
  header: {
    location: string;
    clinicName: string;
    open: string;
    festive: string;
    care15m: string;
    verified: string;
    cached: string;
    clinicDetailsTitle: string;
    clinicDetailsMsg: string;
    notificationsTitle: string;
    notificationsMsg: string;
  };
  hero: {
    greeting: string;
    greetingWithPatient: string;
    subtitle: string;
    hub: string;
    delivery: string;
    verifiedClinic: string;
    statsText: string;
    searchPlaceholder: string;
    sos: string;
    sosAlertTitle: string;
    sosAlertMsg: string;
    nextDose: string;
    take: string;
    taken: string;
    doseLogged: string;
    doseSynced: string;
    bookAppointment: string;
  };
  categories: {
    title: string;
    allServices: string;
    doctor: string;
    lab: string;
    pharmacy: string;
    vitals: string;
    vaccine: string;
    elderly: string;
  };
  quick: {
    title: string;
    bookDoctor: string;
    rxRefill: string;
    reminders: string;
    family: string;
  };
  services: {
    title: string;
    subtitle: string;
    viewAll: string;
    bookTest: string;
  };
  doctors: {
    title: string;
    subtitle: string;
    experience: string;
    fee: string;
    consult: string;
    rating: string;
  };
  bookings: {
    title: string;
    subtitle: string;
    newVisit: string;
    noVisitsTitle: string;
    noVisitsDesc: string;
    bookDoctorAction: string;
    confirmed: string;
    cancelled: string;
    cancelVisit: string;
    cancelConfirmTitle: string;
    cancelConfirmMsg: string;
    keep: string;
    payAtClinic: string;
    couldNotLoad: string;
  };
  prescriptions: {
    title: string;
    subtitle: string;
    noRxTitle: string;
    noRxDesc: string;
    whatsAppSynced: string;
    dailySchedule: string;
    open: string;
    scheduleTitle: string;
    rxNumber: string;
    morning: string;
    afternoon: string;
    night: string;
    orderRefill: string;
    whatsappDeliveryTitle: string;
    whatsappDeliveryMsg: string;
    adherenceTitle: string;
    dosesTakenToday: string;
    markTaken: string;
    takenCheck: string;
    doctorSignature: string;
    clinicPharmacist: string;
  };
  profile: {
    title: string;
    subtitle: string;
    patientName: string;
    patientDetails: string;
    patientLocation: string;
    preferredLanguage: string;
    languageSub: string;
    liveConfig: string;
    liveConfigSub: string;
    activeTheme: string;
    configVersion: string;
    activeSections: string;
    openDevControls: string;
    helpdeskTitle: string;
    callClinic: string;
    whatsappHelp: string;
    emergencyCall: string;
  };
  bookingSheet: {
    title: string;
    doctorFee: string;
    selectDate: string;
    availableSlots: string;
    morning: string;
    afternoon: string;
    evening: string;
    confirmVisit: string;
    confirming: string;
    noSlots: string;
    conflictTitle: string;
    conflictMsg: string;
    successTitle: string;
    successMsg: string;
    viewBookings: string;
    done: string;
    patientSelf: string;
    patientFamily: string;
  };
  common: {
    ok: string;
    cancel: string;
    retry: string;
    loading: string;
    error: string;
    save: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  en: {
    tabs: {
      home: 'Home',
      bookings: 'Bookings',
      prescriptions: 'Prescriptions',
      profile: 'Profile',
    },
    header: {
      location: 'Madhapur, HYD',
      clinicName: 'Dr. Reddy Clinic',
      open: 'Open',
      festive: 'Festive',
      care15m: '15m Care',
      verified: 'Verified',
      cached: 'Cached',
      clinicDetailsTitle: 'Clinic Details',
      clinicDetailsMsg: 'Madhapur Clinic Hub • Dr. Reddy Family Clinic\nTiming: 8:00 AM - 9:30 PM\n15-min medicine delivery zone active.',
      notificationsTitle: 'Notifications',
      notificationsMsg: '✓ Metformin 500mg afternoon dose scheduled for 1:30 PM.',
    },
    hero: {
      greeting: 'Good Morning',
      greetingWithPatient: 'Good Morning, Sunita Ji!',
      subtitle: 'Your clinic care & medicines delivered in 15 mins.',
      hub: 'MADHAPUR HUB',
      delivery: '15 min delivery',
      verifiedClinic: 'Tapza Verified Clinic',
      statsText: '12 Doctors On-duty • Open till 9:30 PM',
      searchPlaceholder: 'Search medicines, tests, Dr. Reddy...',
      sos: 'SOS',
      sosAlertTitle: 'Emergency SOS Alert',
      sosAlertMsg: 'Connecting to Tapza Madhapur Clinic Emergency Desk...',
      nextDose: 'Next Dose',
      take: 'Take',
      taken: '✓ Taken',
      doseLogged: 'Dose logged ✓',
      doseSynced: 'Synced to your WhatsApp medicine tracker.',
      bookAppointment: 'Book Clinic Visit',
    },
    categories: {
      title: 'Explore Care Services',
      allServices: 'All Services',
      doctor: 'Doctor',
      lab: 'Lab @ Home',
      pharmacy: 'Pharmacy',
      vitals: 'BP & Sugar Check',
      vaccine: 'Vaccination',
      elderly: 'Elderly Care',
    },
    quick: {
      title: 'Quick Actions',
      bookDoctor: 'Book Doctor',
      rxRefill: 'Rx Refill',
      reminders: 'Reminders',
      family: 'Family Care',
    },
    services: {
      title: 'Fast Clinic Diagnostics & Care',
      subtitle: 'Certified phlebotomist reaches you in 15-30 mins',
      viewAll: 'View All',
      bookTest: 'Book',
    },
    doctors: {
      title: 'Available Doctors Today',
      subtitle: 'Consult in clinic or on video with Hyderabad specialists',
      experience: 'yrs exp',
      fee: 'Fee',
      consult: 'Consult',
      rating: 'rating',
    },
    bookings: {
      title: 'Bookings',
      subtitle: 'Hyderabad & Vijayawada · instant confirmation',
      newVisit: 'New Visit',
      noVisitsTitle: 'No visits scheduled',
      noVisitsDesc: 'Pick a doctor, choose a slot, and check in with your WhatsApp QR at the desk.',
      bookDoctorAction: 'Book a doctor',
      confirmed: 'Confirmed',
      cancelled: 'Cancelled',
      cancelVisit: 'Cancel visit',
      cancelConfirmTitle: 'Cancel visit?',
      cancelConfirmMsg: 'We will notify the clinic on WhatsApp.',
      keep: 'Keep',
      payAtClinic: 'pay at clinic / UPI',
      couldNotLoad: 'Could not load bookings',
    },
    prescriptions: {
      title: 'Prescriptions',
      subtitle: 'Morning, afternoon & night doses — tap to mark as taken',
      noRxTitle: 'No prescriptions yet',
      noRxDesc: 'After your clinic visit, your Rx appears here and on WhatsApp automatically.',
      whatsAppSynced: 'WhatsApp synced',
      dailySchedule: 'medicines · daily schedule',
      open: 'Open',
      scheduleTitle: 'Medicine Schedule',
      rxNumber: 'Rx',
      morning: 'Morning',
      afternoon: 'Afternoon',
      night: 'Night',
      orderRefill: 'Order Medicine Refill',
      whatsappDeliveryTitle: 'WhatsApp Pharmacy Delivery',
      whatsappDeliveryMsg: 'Tapza Care Pharmacy delivery is active in Hyderabad and Vijayawada.\n\nPrescription will be shared with the clinic pharmacist on WhatsApp for doorstep delivery.',
      adherenceTitle: 'Today Dose Adherence',
      dosesTakenToday: 'doses taken today',
      markTaken: 'Mark as Taken',
      takenCheck: '✓ Taken',
      doctorSignature: 'Verified Digital Prescription',
      clinicPharmacist: 'Tapza Clinic Verified Pharmacist',
    },
    profile: {
      title: 'Profile & family',
      subtitle: 'Language, clinic helpdesk & remote config',
      patientName: 'Sunita Reddy',
      patientDetails: 'Age: 56 • Female • Blood Group: O+',
      patientLocation: '📍 Jubilee Hills, Hyderabad',
      preferredLanguage: 'Preferred Language / భాష / भाषा',
      languageSub: 'Tailored for Hyderabad & Vijayawada clinic families',
      liveConfig: 'Live Remote Config State',
      liveConfigSub: 'Shows active configuration driving the UI without app reload',
      activeTheme: 'Active Theme',
      configVersion: 'Config Schema Version',
      activeSections: 'Active Section Bands',
      openDevControls: 'Open Remote Config & Resilience Controls',
      helpdeskTitle: 'Clinic Helpdesk & Support',
      callClinic: 'Call Clinic Desk (+91 40 2355 8900)',
      whatsappHelp: 'Chat on WhatsApp Helpdesk',
      emergencyCall: 'Emergency Ambulance: 108',
    },
    bookingSheet: {
      title: 'Select Appointment Slot',
      doctorFee: 'Consultation Fee',
      selectDate: 'Select Date',
      availableSlots: 'Available Slots',
      morning: 'Morning',
      afternoon: 'Afternoon',
      evening: 'Evening',
      confirmVisit: 'Confirm Visit',
      confirming: 'Confirming...',
      noSlots: 'No slots available for this date',
      conflictTitle: 'Slot Conflict (409)',
      conflictMsg: 'This slot was just reserved by another patient. Please select another slot.',
      successTitle: 'Appointment Confirmed! 🎉',
      successMsg: 'Your visit has been reserved. You can show your WhatsApp QR at the clinic desk.',
      viewBookings: 'View My Bookings',
      done: 'Done',
      patientSelf: 'For Me (Sunita Reddy)',
      patientFamily: 'For Family Member',
    },
    common: {
      ok: 'OK',
      cancel: 'Cancel',
      retry: 'Retry',
      loading: 'Loading...',
      error: 'An error occurred',
      save: 'Save',
    },
  },
  te: {
    tabs: {
      home: 'హోమ్',
      bookings: 'బుకింగ్‌లు',
      prescriptions: 'ప్రిస్క్రిప్షన్‌లు',
      profile: 'ప్రొఫైల్',
    },
    header: {
      location: 'మాదాపూర్, హైదరాబాద్',
      clinicName: 'డా. రెడ్డి క్లినిక్',
      open: 'ఓపెన్',
      festive: 'పండుగ',
      care15m: '15నిమి కేర్',
      verified: 'ధృవీకరించబడింది',
      cached: 'కాష్ చేయబడింది',
      clinicDetailsTitle: 'క్లినిక్ వివరాలు',
      clinicDetailsMsg: 'మాదాపూర్ క్లినిక్ హబ్ • డా. రెడ్డి ఫ్యామిలీ క్లినిక్\nసమయం: ఉదయం 8:00 - రాత్రి 9:30\n15 నిమిషాల మందుల డెలివరీ పరిధి అందుబాటులో ఉంది.',
      notificationsTitle: 'నోటిఫికేషన్‌లు',
      notificationsMsg: '✓ మధ్యాహ్నం 1:30 PM మెట్‌ఫార్మిన్ 500mg డోస్ రిమైండర్ సిద్ధంగా ఉంది.',
    },
    hero: {
      greeting: 'నమస్కారం',
      greetingWithPatient: 'నమస్కారం, సునీత గారు!',
      subtitle: 'మీ క్లినిక్ సంరక్షణ & 15 నిమిషాల్లో మందుల డెలివరీ.',
      hub: 'మాదాపూర్ హబ్',
      delivery: '15 నిమి డెలివరీ',
      verifiedClinic: 'టాప్జా వెరిఫైడ్ క్లినిక్',
      statsText: '12 మంది వైద్యులు విధుల్లో • రాత్రి 9:30 వరకు',
      searchPlaceholder: 'మందులు, పరీక్షలు, డా. రెడ్డి కోసం వెతకండి...',
      sos: 'SOS',
      sosAlertTitle: 'అత్యవసర SOS హెచ్చరిక',
      sosAlertMsg: 'టాప్జా మాదాపూర్ క్లినిక్ ఎమర్జెన్సీ డెస్క్‌కి కనెక్ట్ అవుతోంది...',
      nextDose: 'తదుపరి మందు',
      take: 'తీసుకున్నాను',
      taken: '✓ తీసుకున్నాను',
      doseLogged: 'మందు నమోదు ✓',
      doseSynced: 'WhatsApp ట్రాకర్‌కు సమకాలీకరించబడింది.',
      bookAppointment: 'క్లినిక్ అపాయింట్‌మెంట్ బుక్ చేయండి',
    },
    categories: {
      title: 'క్లినిక్ సేవల వివరాలు',
      allServices: 'అన్ని సేవలు',
      doctor: 'డాక్టర్ సంప్రదింపు',
      lab: 'ల్యాబ్ @ హోమ్',
      pharmacy: 'ఫార్మసీ (మందులు)',
      vitals: 'బీపీ & షుగర్ చెక్',
      vaccine: 'టీకాలు (వ్యాక్సినేషన్)',
      elderly: 'వృద్ధుల సంరక్షణ',
    },
    quick: {
      title: 'త్వరిత చర్యలు',
      bookDoctor: 'డాక్టర్‌ను బుక్ చేయండి',
      rxRefill: 'మందుల రీఫిల్',
      reminders: 'డోస్ రిమైండర్లు',
      family: 'కుటుంబ సంరక్షణ',
    },
    services: {
      title: 'ఫాస్ట్ క్లినిక్ డయాగ్నస్టిక్స్ & కేర్',
      subtitle: 'సర్టిఫైడ్ ల్యాబ్ నిపుణులు 15-30 నిమిషాల్లో చేరుకుంటారు',
      viewAll: 'అన్నీ చూడండి',
      bookTest: 'బుక్ చేయండి',
    },
    doctors: {
      title: 'ఈ రోజు అందుబాటులో ఉన్న వైద్యులు',
      subtitle: 'క్లినిక్‌లో లేదా వీడియోలో నిపుణులను సంప్రదించండి',
      experience: 'సంవత్సరాల అనుభవం',
      fee: 'రుసుము',
      consult: 'సంప్రదించండి',
      rating: 'రేటింగ్',
    },
    bookings: {
      title: 'బుకింగ్‌లు',
      subtitle: 'హైదరాబాద్ & విజయవాడ · తక్షణ నిర్ధారణ',
      newVisit: '+ కొత్త బుకింగ్',
      noVisitsTitle: 'షెడ్యూల్ చేసిన సందర్శనలు లేవు',
      noVisitsDesc: 'వైద్యుడిని ఎంచుకోండి, సమయాన్ని బుక్ చేయండి మరియు డెస్క్ వద్ద WhatsApp QRతో చెక్ ఇన్ చేయండి.',
      bookDoctorAction: 'డాక్టర్‌ను బుక్ చేయండి',
      confirmed: 'ధృవీకరించబడింది',
      cancelled: 'రద్దు చేయబడింది',
      cancelVisit: 'రద్దు చేయండి',
      cancelConfirmTitle: 'సందర్శనను రద్దు చేయాలా?',
      cancelConfirmMsg: 'మేము WhatsAppలో క్లినిక్‌కి తెలియజేస్తాము.',
      keep: 'ఉంచండి',
      payAtClinic: 'క్లినిక్‌లో లేదా UPI ద్వారా చెల్లించండి',
      couldNotLoad: 'బుకింగ్‌లను లోడ్ చేయలేకపోయాము',
    },
    prescriptions: {
      title: 'ప్రిస్క్రిప్షన్‌లు',
      subtitle: 'ఉదయం, మధ్యాహ్నం & రాత్రి మందులు — తీసుకున్నట్లు గుర్తించండి',
      noRxTitle: 'ఇంకా ప్రిస్క్రిప్షన్‌లు లేవు',
      noRxDesc: 'మీ క్లినిక్ సందర్శన తర్వాత, మీ ప్రిస్క్రిప్షన్ ఇక్కడ మరియు WhatsAppలో స్వయంచాలకంగా కనిపిస్తుంది.',
      whatsAppSynced: 'WhatsApp సమకాలీకరించబడింది',
      dailySchedule: 'మందులు · రోజువారీ షెడ్యూల్',
      open: 'తెరవండి',
      scheduleTitle: 'మందుల సమయ పట్టిక',
      rxNumber: 'ప్రిస్క్రిప్షన్',
      morning: 'ఉదయం',
      afternoon: 'మధ్యాహ్నం',
      night: 'రాత్రి',
      orderRefill: 'మందుల రీఫిల్ ఆర్డర్ చేయండి',
      whatsappDeliveryTitle: 'WhatsApp ఫార్మసీ డెలివరీ',
      whatsappDeliveryMsg: 'హైదరాబాద్ & విజయవాడలో టాప్జా కేర్ ఫార్మసీ డెలివరీ అందుబాటులో ఉంది.\n\nమీ ప్రిస్క్రిప్షన్ డోర్‌స్టెప్ డెలివరీ కోసం ఫార్మసిస్ట్‌తో పంచుకోబడుతుంది.',
      adherenceTitle: 'ఈ రోజు మందుల పురోగతి',
      dosesTakenToday: 'ఈ రోజు తీసుకున్న మందులు',
      markTaken: 'తీసుకున్నట్లు గుర్తించండి',
      takenCheck: '✓ తీసుకున్నాను',
      doctorSignature: 'ధృవీకరించబడిన డిజిటల్ ప్రిస్క్రిప్షన్',
      clinicPharmacist: 'టాప్జా క్లినిక్ సర్టిఫైడ్ ఫార్మసిస్ట్',
    },
    profile: {
      title: 'ప్రొఫైల్ & కుటుంబం',
      subtitle: 'భాష, క్లినిక్ సహాయం & సెట్టింగ్‌లు',
      patientName: 'సునీత రెడ్డి',
      patientDetails: 'వయస్సు: 56 • స్త్రీ • బ్లడ్ గ్రూప్: O+',
      patientLocation: '📍 జూబ్లీహిల్స్, హైదరాబాద్',
      preferredLanguage: 'ప్రాధాన్య భాష / Preferred Language',
      languageSub: 'హైదరాబాద్ & విజయవాడ క్లినిక్ కుటుంబాల కోసం రూపొందించబడింది',
      liveConfig: 'లైవ్ రిమోట్ కాన్ఫిగ్ స్థితి',
      liveConfigSub: 'యాప్ రీలోడ్ లేకుండా UI నడుపుతున్న కాన్ఫిగరేషన్',
      activeTheme: 'యాక్టివ్ థీమ్',
      configVersion: 'కాన్ఫిగ్ వెర్షన్',
      activeSections: 'యాక్టివ్ సెక్షన్లు',
      openDevControls: 'రిమోట్ కాన్ఫిగ్ & స్థితి నియంత్రణలు తెరవండి',
      helpdeskTitle: 'క్లినిక్ హెల్ప్‌డెస్క్ & సహాయం',
      callClinic: 'క్లినిక్ డెస్క్‌కి కాల్ చేయండి (+91 40 2355 8900)',
      whatsappHelp: 'WhatsApp హెల్ప్‌డెస్క్‌లో చాట్ చేయండి',
      emergencyCall: 'అత్యవసర అంబులెన్స్: 108',
    },
    bookingSheet: {
      title: 'అపాయింట్‌మెంట్ సమయాన్ని ఎంచుకోండి',
      doctorFee: 'సంప్రదింపు రుసుము',
      selectDate: 'తేదీని ఎంచుకోండి',
      availableSlots: 'అందుబాటులో ఉన్న సమయాలు',
      morning: 'ఉదయం',
      afternoon: 'మధ్యాహ్నం',
      evening: 'సాయంత్రం',
      confirmVisit: 'విజిట్ ధృవీకరించండి',
      confirming: 'ధృవీకరిస్తున్నాము...',
      noSlots: 'ఈ తేదీకి సమయాలు అందుబాటులో లేవు',
      conflictTitle: 'స్లాట్ వివాదం (409)',
      conflictMsg: 'ఈ సమయాన్ని మరొకరు ఇప్పుడే బుక్ చేసుకున్నారు. దయచేసి వేరే సమయాన్ని ఎంచుకోండి.',
      successTitle: 'అపాయింట్‌మెంట్ ఖరారైంది! 🎉',
      successMsg: 'మీ విజిట్ రిజర్వ్ చేయబడింది. క్లినిక్ డెస్క్ వద్ద మీ WhatsApp QR పాస్ చూపించవచ్చు.',
      viewBookings: 'నా బుకింగ్‌లు చూడండి',
      done: 'పూర్తయింది',
      patientSelf: 'నా కోసం (సునీత రెడ్డి)',
      patientFamily: 'కుటుంబ సభ్యుడి కోసం',
    },
    common: {
      ok: 'సరే',
      cancel: 'రద్దు చేయండి',
      retry: 'మళ్లీ ప్రయత్నించండి',
      loading: 'లోడ్ అవుతోంది...',
      error: 'లోపం సంభవించింది',
      save: 'భద్రపరచు',
    },
  },
  hi: {
    tabs: {
      home: 'होम',
      bookings: 'बुकिंग',
      prescriptions: 'पर्चे',
      profile: 'प्रोफाइल',
    },
    header: {
      location: 'माधापुर, हैदराबाद',
      clinicName: 'डॉ. रेड्डी क्लिनिक',
      open: 'खुला है',
      festive: 'उत्सव',
      care15m: '15 मिनट सेवा',
      verified: 'सत्यापित',
      cached: 'कैश्ड',
      clinicDetailsTitle: 'क्लिनिक विवरण',
      clinicDetailsMsg: 'माधापुर क्लिनिक हब • डॉ. रेड्डी फैमिली क्लिनिक\nसमय: सुबह 8:00 - रात 9:30\n15 मिनट दवा डिलीवरी दायरा सक्रिय है।',
      notificationsTitle: 'सूचनाएं',
      notificationsMsg: '✓ दोपहर 1:30 बजे मेटफॉर्मिन 500mg खुराक का रिमाइंडर सक्रिय है।',
    },
    hero: {
      greeting: 'नमस्ते',
      greetingWithPatient: 'नमस्ते, सुनीता जी!',
      subtitle: 'आपकी क्लिनिक देखभाल और 15 मिनट में दवाइयाँ डिलीवरी।',
      hub: 'माधापुर हब',
      delivery: '15 मिनट डिलीवरी',
      verifiedClinic: 'टैपज़ा सत्यापित क्लिनिक',
      statsText: '12 डॉक्टर ड्यूटी पर • रात 9:30 बजे तक',
      searchPlaceholder: 'दवाइयाँ, टेस्ट, डॉ. रेड्डी खोजें...',
      sos: 'आपातकाल',
      sosAlertTitle: 'आपातकालीन एसओएस अलर्ट',
      sosAlertMsg: 'टैपज़ा माधापुर क्लिनिक आपातकालीन डेस्क से संपर्क किया जा रहा है...',
      nextDose: 'अगली खुराक',
      take: 'ले लिया',
      taken: '✓ ले लिया',
      doseLogged: 'खुराक दर्ज ✓',
      doseSynced: 'व्हाट्सएप दवा ट्रैकर पर सिंक किया गया।',
      bookAppointment: 'क्लिनिक अपॉइंटमेंट बुक करें',
    },
    categories: {
      title: 'देखभाल सेवाएँ खोजें',
      allServices: 'सभी सेवाएँ',
      doctor: 'डॉक्टर परामर्श',
      lab: 'लैब @ होम',
      pharmacy: 'फार्मेसी (दवाइयाँ)',
      vitals: 'बीपी व शुगर जाँच',
      vaccine: 'टीकाकरण',
      elderly: 'बुजुर्गों की देखभाल',
    },
    quick: {
      title: 'त्वरित सेवाएँ',
      bookDoctor: 'डॉक्टर बुक करें',
      rxRefill: 'पर्चा रीफिल',
      reminders: 'दवा रिमाइंडर',
      family: 'परिवार देखभाल',
    },
    services: {
      title: 'त्वरित क्लिनिक जाँच और देखभाल',
      subtitle: 'प्रमाणित लैब तकनीशियन 15-30 मिनट में आपके घर पहुंचेंगे',
      viewAll: 'सभी देखें',
      bookTest: 'बुक करें',
    },
    doctors: {
      title: 'आज उपलब्ध डॉक्टर',
      subtitle: 'क्लिनिक में या वीडियो पर विशेषज्ञ डॉक्टर से परामर्श लें',
      experience: 'वर्ष अनुभव',
      fee: 'शुल्क',
      consult: 'परामर्श लें',
      rating: 'रेटिंग',
    },
    bookings: {
      title: 'मेरी बुकिंग',
      subtitle: 'हैदराबाद और विजयवाड़ा · तत्काल पुष्टि',
      newVisit: '+ नई विज़िट',
      noVisitsTitle: 'कोई विज़िट निर्धारित नहीं है',
      noVisitsDesc: 'डॉक्टर चुनें, स्लॉट बुक करें और क्लिनिक डेस्क पर अपना व्हाट्सएप क्यूआर दिखाएं।',
      bookDoctorAction: 'डॉक्टर बुक करें',
      confirmed: 'पुष्टीकृत',
      cancelled: 'रद्द',
      cancelVisit: 'विज़िट रद्द करें',
      cancelConfirmTitle: 'क्या विज़िट रद्द करें?',
      cancelConfirmMsg: 'हम व्हाट्सएप पर क्लिनिक को सूचित करेंगे।',
      keep: 'रखें',
      payAtClinic: 'क्लिनिक में या यूपीआई द्वारा भुगतान करें',
      couldNotLoad: 'बुकिंग लोड नहीं हो सकी',
    },
    prescriptions: {
      title: 'दवा पर्चे',
      subtitle: 'सुबह, दोपहर और रात की खुराक — लेने के बाद टिक करें',
      noRxTitle: 'अभी कोई पर्चे नहीं हैं',
      noRxDesc: 'क्लिनिक विज़िट के बाद आपका पर्चा यहाँ और व्हाट्सएप पर अपने आप दिखने लगेगा।',
      whatsAppSynced: 'व्हाट्सएप सिंक',
      dailySchedule: 'दवाइयाँ · दैनिक कार्यक्रम',
      open: 'खोलें',
      scheduleTitle: 'दवा समय सारिणी',
      rxNumber: 'पर्चा संख्या',
      morning: 'सुबह',
      afternoon: 'दोपहर',
      night: 'रात',
      orderRefill: 'दवा दोबारा मँगवाएँ',
      whatsappDeliveryTitle: 'व्हाट्सएप फार्मेसी डिलीवरी',
      whatsappDeliveryMsg: 'हैदराबाद और विजयवाड़ा में टैपज़ा केयर फार्मेसी डिलीवरी सक्रिय है।\n\nघर पर डिलीवरी के लिए आपका पर्चा व्हाट्सएप पर क्लिनिक फार्मासिस्ट को भेजा जाएगा।',
      adherenceTitle: 'आज की खुराक स्थिति',
      dosesTakenToday: 'खुराकें आज ली गईं',
      markTaken: 'ले लिया मार्क करें',
      takenCheck: '✓ ले लिया',
      doctorSignature: 'प्रमाणित डिजिटल पर्चा',
      clinicPharmacist: 'टैपज़ा क्लिनिक प्रमाणित फार्मासिस्ट',
    },
    profile: {
      title: 'प्रोफाइल और परिवार',
      subtitle: 'भाषा, क्लिनिक सहायता व सेटिंग्स',
      patientName: 'सुनीता रेड्डी',
      patientDetails: 'उम्र: 56 • महिला • रक्त समूह: O+',
      patientLocation: '📍 जुबली हिल्स, हैदराबाद',
      preferredLanguage: 'पसंदीदा भाषा / Preferred Language',
      languageSub: 'हैदराबाद व विजयवाड़ा क्लिनिक परिवारों के लिए विशेष रूप से तैयार',
      liveConfig: 'लाइव रिमोट कॉन्फिग स्थिति',
      liveConfigSub: 'ऐप को रीलोड किए बिना यूआई चला रहा कॉन्फिगरेशन',
      activeTheme: 'सक्रिय थीम',
      configVersion: 'कॉन्फिग संस्करण',
      activeSections: 'सक्रिय अनुभाग',
      openDevControls: 'रिमोट कॉन्फिग व रेजिलिएंस नियंत्रण खोलें',
      helpdeskTitle: 'क्लिनिक सहायता केंद्र',
      callClinic: 'क्लिनिक रिसेप्शन को कॉल करें (+91 40 2355 8900)',
      whatsappHelp: 'व्हाट्सएप सहायता पर चैट करें',
      emergencyCall: 'आपातकालीन एम्बुलेंस: 108',
    },
    bookingSheet: {
      title: 'अपॉइंटमेंट समय चुनें',
      doctorFee: 'परामर्श शुल्क',
      selectDate: 'तारीख चुनें',
      availableSlots: 'उपलब्ध स्लॉट',
      morning: 'सुबह',
      afternoon: 'दोपहर',
      evening: 'शाम',
      confirmVisit: 'विज़िट पक्की करें',
      confirming: 'पुष्टि हो रही है...',
      noSlots: 'इस तारीख के लिए कोई स्लॉट उपलब्ध नहीं है',
      conflictTitle: 'स्लॉट विवाद (409)',
      conflictMsg: 'यह स्लॉट अभी किसी अन्य मरीज ने बुक कर लिया है। कृपया दूसरा स्लॉट चुनें।',
      successTitle: 'अपॉइंटमेंट पक्का हो गया! 🎉',
      successMsg: 'आपकी विज़िट बुक हो गई है। क्लिनिक डेस्क पर आप अपना व्हाट्सएप क्यूआर पास दिखा सकते हैं।',
      viewBookings: 'मेरी बुकिंग देखें',
      done: 'हो गया',
      patientSelf: 'मेरे लिए (सुनीता रेड्डी)',
      patientFamily: 'परिवार के सदस्य के लिए',
    },
    common: {
      ok: 'ठीक है',
      cancel: 'रद्द करें',
      retry: 'पुनः प्रयास करें',
      loading: 'लोड हो रहा है...',
      error: 'एक त्रुटि हुई',
      save: 'सहेजें',
    },
  },
};
