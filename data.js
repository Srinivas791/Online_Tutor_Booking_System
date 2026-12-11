// VidyaSetu — Indian Tutor Booking Dataset

window.VIDYASETU_DATA = {
  categories: [
    {
      id: "CBSE",
      icon: "📘",
      title: "CBSE Class 1–12",
      desc: "NCERT mastery, sample papers & Board exam strategy",
      tutorsLabel: "420+ Tutors"
    },
    {
      id: "ICSE",
      icon: "📗",
      title: "ICSE & ISC Boards",
      desc: "Concept-deep Maths, Science, English Literature & Commerce",
      tutorsLabel: "210+ Tutors"
    },
    {
      id: "JEE",
      icon: "⚛️",
      title: "JEE Main & Advanced",
      desc: "IITian mentors for Physics, Chemistry & Calculus",
      tutorsLabel: "185+ IIT/NIT Mentors"
    },
    {
      id: "NEET",
      icon: "🩺",
      title: "NEET UG Medical",
      desc: "Line-by-line NCERT Biology, Organic Chem & Physics",
      tutorsLabel: "160+ AIIMS/MBBS Mentors"
    },
    {
      id: "CUET",
      icon: "🎓",
      title: "CUET & Olympiads",
      desc: "DU/Central Univ entrance, NTSE, IOQM & IMO prep",
      tutorsLabel: "130+ Tutors"
    },
    {
      id: "Coding",
      icon: "💻",
      title: "Coding, Python & DSA",
      desc: "CBSE CS/IP, Scratch, Python, Web Dev & Placements",
      tutorsLabel: "240+ Engineers"
    },
    {
      id: "Languages",
      icon: "🗣️",
      title: "English, Hindi & UPSC",
      desc: "Spoken fluency, IELTS, Sanskrit & UPSC Essay",
      tutorsLabel: "195+ Coaches"
    },
    {
      id: "State Board",
      icon: "🏛️",
      title: "State Boards (MH/KA/TN)",
      desc: "Regional syllabus clarity in local languages & English",
      tutorsLabel: "260+ Tutors"
    }
  ],

  tutors: [
    {
      id: "t1",
      name: "Aarav Sharma",
      initials: "AS",
      avatarBg: "linear-gradient(135deg, #14213D, #274C77)",
      city: "New Delhi",
      credential: "IIT Delhi · M.Tech Applied Physics",
      experience: 8,
      rating: 4.96,
      reviewCount: 318,
      sessionsCompleted: 1840,
      hourlyRate: 750,
      freeDemo: true,
      availableToday: true,
      boards: ["JEE", "CBSE", "ICSE"],
      classes: ["Class 11-12", "Competitive"],
      subjects: ["Physics", "Mechanics", "Electromagnetism", "JEE Numericals"],
      languages: ["English", "Hindi", "Hinglish"],
      responseTime: "10 mins",
      bio: "Former FIITJEE senior faculty & IIT Delhi graduate. I break down tough rotational mechanics and electrodynamics into visual intuition + PYQ drills so students solve JEE Main & Advanced problems with confidence.",
      highlights: [
        "Guided 45+ students to 99+ percentile in JEE Main Physics",
        "Custom chapter-wise PYQ sheets & live digital pen whiteboard",
        "Aadhaar & IIT Degree Verified"
      ],
      reviews: [
        { student: "Rishabh M. (Gurugram)", score: "99.3 %ile JEE Main", text: "Aarav sir turned Rotational Motion from my weakest chapter into my highest scoring one." },
        { student: "Kavya N. (Noida)", score: "97/100 CBSE Physics", text: "Super clear derivations and calm doubt clearing after every class." }
      ]
    },
    {
      id: "t2",
      name: "Dr. Priya Nair",
      initials: "PN",
      avatarBg: "linear-gradient(135deg, #0F766E, #14B8A6)",
      city: "Kochi, Kerala",
      credential: "AIIMS New Delhi · MBBS, NEET Mentor",
      experience: 6,
      rating: 4.98,
      reviewCount: 274,
      sessionsCompleted: 1420,
      hourlyRate: 800,
      freeDemo: true,
      availableToday: true,
      boards: ["NEET", "CBSE"],
      classes: ["Class 11-12", "Competitive"],
      subjects: ["Biology", "Human Physiology", "Genetics", "NCERT Botany"],
      languages: ["English", "Hindi", "Hinglish"],
      responseTime: "12 mins",
      bio: "AIIMS alumna helping NEET aspirants score 340+/360 in Biology through active-recall NCERT line mapping, assertion-reason drills, and rapid memory mind-maps.",
      highlights: [
        "Line-by-line NCERT Class 11 & 12 mastery sheets included",
        "Weekly 45-min NEET OMR speed mock reviews",
        "Aadhaar & Medical Council Verified"
      ],
      reviews: [
        { student: "Sneha R. (Hyderabad)", score: "665/720 NEET UG", text: "Every diagram and exception from NCERT was drilled so thoroughly that the real exam felt easy." },
        { student: "Arjun K. (Bengaluru)", score: "350/360 NEET Bio", text: "Best Biology mentor! Her flashcard method saved me hours of rote learning." }
      ]
    },
    {
      id: "t3",
      name: "Meenakshi Iyer",
      initials: "MI",
      avatarBg: "linear-gradient(135deg, #9D174D, #EC4899)",
      city: "Chennai, Tamil Nadu",
      credential: "M.Sc Mathematics, Madras University · B.Ed",
      experience: 11,
      rating: 4.93,
      reviewCount: 405,
      sessionsCompleted: 2650,
      hourlyRate: 550,
      freeDemo: true,
      availableToday: true,
      boards: ["CBSE", "ICSE", "State Board"],
      classes: ["Class 6-8", "Class 9-10", "Class 11-12"],
      subjects: ["Mathematics", "Trigonometry", "Calculus", "Geometry"],
      languages: ["English", "Tamil"],
      responseTime: "8 mins",
      bio: "11+ years teaching CBSE, ICSE, and Tamil Nadu State Board Mathematics. Specialized in removing 'maths fear' in Class 8–12 students with step-by-step board marking-scheme answers.",
      highlights: [
        "100% of 2025 Class 10 & 12 batch scored 90%+ in Board Maths",
        "Bilingual explanations in English & Tamil on request",
        "Parent progress update after every 4 sessions"
      ],
      reviews: [
        { student: "Lakshmi S. (Parent, Chennai)", score: "98/100 Class 10 CBSE", text: "My daughter jumped from 68% in pre-boards to 98 in CBSE Boards thanks to Meenakshi ma'am." },
        { student: "Pranav V. (Coimbatore)", score: "95/100 ICSE Maths", text: "Very patient and gives exact step-marking tips." }
      ]
    },
    {
      id: "t4",
      name: "Rohan Deshmukh",
      initials: "RD",
      avatarBg: "linear-gradient(135deg, #B45309, #F59E0B)",
      city: "Pune, Maharashtra",
      credential: "BITS Pilani · Ex-SDE & Coding Mentor",
      experience: 5,
      rating: 4.91,
      reviewCount: 192,
      sessionsCompleted: 980,
      hourlyRate: 700,
      freeDemo: true,
      availableToday: false,
      boards: ["Coding", "CBSE", "ICSE"],
      classes: ["Class 6-8", "Class 9-10", "Class 11-12", "Skills"],
      subjects: ["Python", "Java", "Data Structures & Algorithms", "Web Development", "SQL"],
      languages: ["English", "Hindi", "Marathi"],
      responseTime: "15 mins",
      bio: "Software engineer turned full-time educator teaching CBSE Class 11–12 Computer Science/IP, ICSE Java (BlueJ), and college DSA/Python interviews with live pair programming.",
      highlights: [
        "Hands-on GitHub mini-projects + CBSE practical viva prep",
        "Covers Class 6–12 coding foundations up to LeetCode DSA",
        "Aadhaar & BITS Pilani Alumni Verified"
      ],
      reviews: [
        { student: "Tanmay P. (Pune)", score: "99/100 CBSE CS", text: "Rohan bhaiya explains recursion and SQL joins so practically that coding became my favourite subject." },
        { student: "Ishita G. (Mumbai)", score: "Placed at Tier-1 Tech", text: "Helped me crack Python & DSA interviews in 8 weeks." }
      ]
    },
    {
      id: "t5",
      name: "Ananya Chatterjee",
      initials: "AC",
      avatarBg: "linear-gradient(135deg, #4338CA, #6366F1)",
      city: "Kolkata, West Bengal",
      credential: "St. Stephen's College, DU · MA English",
      experience: 7,
      rating: 4.94,
      reviewCount: 229,
      sessionsCompleted: 1310,
      hourlyRate: 600,
      freeDemo: true,
      availableToday: true,
      boards: ["CUET", "ICSE", "CBSE", "Languages"],
      classes: ["Class 6-8", "Class 9-10", "Class 11-12", "Competitive"],
      subjects: ["English Literature", "CUET General & Verbal", "Spoken English", "Creative Writing"],
      languages: ["English", "Bengali", "Hindi"],
      responseTime: "10 mins",
      bio: "DU alumna coaching students for ICSE/ISC English, CBSE Board writing formats, CUET English 200/200 prep, and confident spoken English communication.",
      highlights: [
        "18 students scored 100 percentile in CUET English 2025",
        "Detailed essay, letter & comprehension line-by-line feedback",
        "Comfortable with English, Bengali & Hindi learners"
      ],
      reviews: [
        { student: "Debopriyo B. (Kolkata)", score: "198/200 CUET English", text: "Her vocabulary drills and ISC Shakespeare notes are unmatched." },
        { student: "Niharika D. (Jaipur)", score: "97/100 CBSE English", text: "Boosted my spoken fluency and board writing speed." }
      ]
    },
    {
      id: "t6",
      name: "Karthik Subramanian",
      initials: "KS",
      avatarBg: "linear-gradient(135deg, #1E3A8A, #0284C7)",
      city: "Hyderabad, Telangana",
      credential: "NIT Trichy · M.Sc Chemistry",
      experience: 9,
      rating: 4.89,
      reviewCount: 256,
      sessionsCompleted: 1620,
      hourlyRate: 650,
      freeDemo: true,
      availableToday: true,
      boards: ["JEE", "NEET", "CBSE", "State Board"],
      classes: ["Class 9-10", "Class 11-12", "Competitive"],
      subjects: ["Organic Chemistry", "Physical Chemistry", "Inorganic Chemistry", "Science"],
      languages: ["English", "Telugu", "Hindi"],
      responseTime: "14 mins",
      bio: "Making Organic Reaction Mechanisms & Physical Chemistry numericals intuitive instead of memorization. Specialist for JEE, NEET, and Telangana/AP Intermediate & CBSE.",
      highlights: [
        "Named-reaction & reagent cheat-sheets after every module",
        "Bilingual support in English & Telugu",
        "Aadhaar & NIT Degree Verified"
      ],
      reviews: [
        { student: "Sai Teja R. (Hyderabad)", score: "98.8 %ile JEE Chem", text: "Organic Chemistry used to scare me; Karthik sir's mechanism tree fixed everything." },
        { student: "Harshita M. (Vijayawada)", score: "96/100 Boards", text: "Very structured revision tests every Sunday." }
      ]
    },
    {
      id: "t7",
      name: "Neha Kulkarni",
      initials: "NK",
      avatarBg: "linear-gradient(135deg, #7C2D12, #EA580C)",
      city: "Bengaluru, Karnataka",
      credential: "B.Ed, Christ University · Primary & Middle Specialist",
      experience: 6,
      rating: 4.92,
      reviewCount: 168,
      sessionsCompleted: 1120,
      hourlyRate: 450,
      freeDemo: true,
      availableToday: true,
      boards: ["CBSE", "ICSE", "State Board"],
      classes: ["Class 1-5", "Class 6-8"],
      subjects: ["Maths", "Science", "English", "EVS & Olympiad Foundation"],
      languages: ["English", "Kannada", "Hindi", "Marathi"],
      responseTime: "7 mins",
      bio: "Warm, interactive tutor for Class 1 to 8 students using visual storytelling, mental-math games, and gentle homework support so younger kids love studying online.",
      highlights: [
        "Interactive whiteboard & gamified quizzes for Classes 1–8",
        "Weekly parent summary on WhatsApp/Email",
        "Child-safe certified & Aadhaar verified"
      ],
      reviews: [
        { student: "Deepa R. (Parent, Bengaluru)", score: "Grade A+ Class 5", text: "My 10-year-old actually looks forward to his evening Maths class with Neha ma'am!" },
        { student: "Vivek S. (Parent, Mysuru)", score: "94% Class 7 ICSE", text: "Very kind, punctual, and builds strong basics." }
      ]
    },
    {
      id: "t8",
      name: "Fatima Khan",
      initials: "FK",
      avatarBg: "linear-gradient(135deg, #065F46, #10B981)",
      city: "Lucknow, Uttar Pradesh",
      credential: "JNU New Delhi · M.Phil Humanities & UPSC Mentor",
      experience: 8,
      rating: 4.88,
      reviewCount: 147,
      sessionsCompleted: 890,
      hourlyRate: 600,
      freeDemo: true,
      availableToday: false,
      boards: ["Languages", "CUET", "CBSE"],
      classes: ["Class 9-10", "Class 11-12", "Competitive", "Skills"],
      subjects: ["Hindi", "History & Political Science", "UPSC Essay & GS", "Social Science"],
      languages: ["Hindi", "English", "Hinglish"],
      responseTime: "20 mins",
      bio: "Coaching Class 9–12 Humanities (History, Pol Science, Hindi), CUET domain papers, and UPSC CSE Mains answer-writing structure with crisp feedback.",
      highlights: [
        "Structured answer-writing templates for Boards & UPSC",
        "Pure Hindi & Bilingual English medium batches",
        "Aadhaar & JNU Alumni Verified"
      ],
      reviews: [
        { student: "Aditya T. (Lucknow)", score: "99/100 CBSE Pol Sci", text: "Ma'am's flowchart approach for 6-mark board answers is gold." },
        { student: "Pooja S. (Patna)", score: "194/200 CUET History", text: "Deep NCERT line clarity and regular answer checks." }
      ]
    },
    {
      id: "t9",
      name: "Vikramaditya Rao",
      initials: "VR",
      avatarBg: "linear-gradient(135deg, #312E81, #4F46E5)",
      city: "Mumbai, Maharashtra",
      credential: "CA & IIM Indore Alumnus · Commerce & Quant",
      experience: 10,
      rating: 4.95,
      reviewCount: 215,
      sessionsCompleted: 1510,
      hourlyRate: 950,
      freeDemo: true,
      availableToday: true,
      boards: ["CBSE", "ICSE", "CUET", "State Board"],
      classes: ["Class 11-12", "Competitive", "Skills"],
      subjects: ["Accountancy", "Economics", "Business Studies", "Quantitative Aptitude"],
      languages: ["English", "Hindi", "Hinglish"],
      responseTime: "11 mins",
      bio: "Chartered Accountant & IIM alumnus teaching Class 11–12 Accountancy, Microeconomics/Macroeconomics, CUET Commerce, and CAT/IPMAT Quantitative Aptitude.",
      highlights: [
        "Real-world balance sheet case studies + 100% board format accuracy",
        "Dedicated IPMAT/CUET/CAT speed-math shortcuts",
        "ICAI & IIM Verified"
      ],
      reviews: [
        { student: "Rhea K. (Mumbai)", score: "99/100 ISC Accounts", text: "Balance sheets finally tally in one go! Best Commerce teacher." },
        { student: "Manav J. (Ahmedabad)", score: "98.7 %ile IPMAT", text: "Vikram sir's quant shortcuts doubled my attempt rate." }
      ]
    },
    {
      id: "t10",
      name: "Harpreet Singh Gill",
      initials: "HG",
      avatarBg: "linear-gradient(135deg, #1F2937, #4B5563)",
      city: "Chandigarh",
      credential: "PEC Chandigarh · Olympiad & Foundation Coach",
      experience: 7,
      rating: 4.86,
      reviewCount: 134,
      sessionsCompleted: 780,
      hourlyRate: 500,
      freeDemo: true,
      availableToday: true,
      boards: ["CBSE", "JEE", "CUET"],
      classes: ["Class 6-8", "Class 9-10"],
      subjects: ["Foundation Maths", "NTSE / IOQM", "Science", "Mental Ability"],
      languages: ["English", "Hindi", "Hinglish"],
      responseTime: "9 mins",
      bio: "Helping Class 6–10 students build early JEE/Olympiad problem-solving muscle alongside school boards without overwhelming stress.",
      highlights: [
        "IOQM, NSO & IMO Olympiad level problem sets",
        "Affordable ₹500/hr 1-on-1 foundation coaching",
        "Aadhaar & Degree Verified"
      ],
      reviews: [
        { student: "Kabir B. (Chandigarh)", score: "IOQM Qualifier", text: "Fun puzzles and crystal-clear Number Theory concepts." },
        { student: "Simran K. (Ludhiana)", score: "96% Class 9 CBSE", text: "Builds strong confidence early for JEE prep." }
      ]
    }
  ],

  testimonials: [
    {
      score: "98.4% in CBSE Class 12",
      quote: "Booking a free 30-minute demo first gave us total confidence. My son went from 74% in pre-boards to 97 in Physics and 98 in Maths in just 3 months.",
      author: "Rajeshwari Iyer",
      location: "Parent · Indiranagar, Bengaluru"
    },
    {
      score: "99.3 %ile in JEE Main",
      quote: "Unlike crowded 100-student coaching batches, 1-on-1 IST evening slots let me pause and ask every silly doubt in Mechanics and Organic Chemistry.",
      author: "Rishabh Malhotra",
      location: "Student · Sector 45, Gurugram"
    },
    {
      score: "665/720 in NEET UG",
      quote: "Dr. Priya's line-by-line NCERT Biology sessions and Sunday test reviews were the game-changer. Paying via UPI for monthly packs was seamless.",
      author: "Sneha Reddy",
      location: "NEET Aspirant · Jubilee Hills, Hyderabad"
    }
  ],

  faqs: [
    {
      q: "Is the first 30-minute demo class really ₹0?",
      a: "Yes! Every verified tutor on VidyaSetu offers a 30-minute 1-on-1 trial demo at ₹0 so students and parents can test the teaching style, audio/whiteboard quality, and syllabus fit before paying."
    },
    {
      q: "What payment methods are supported in India?",
      a: "We support all major Indian payment modes: UPI (Google Pay, PhonePe, Paytm, BHIM), RuPay/Visa/Mastercard debit & credit cards, and NetBanking across SBI, HDFC, ICICI, Axis, and more."
    },
    {
      q: "Can I choose a tutor who teaches in Hindi or regional languages?",
      a: "Absolutely. Use the Teaching Language filter to find tutors fluent in English, Hindi, Hinglish, Tamil, Telugu, Kannada, Bengali, or Marathi."
    },
    {
      q: "What if I need to reschedule or cancel an IST slot?",
      a: "You can reschedule or cancel directly from 'My Bookings' at any time. Rescheduling at least 4 hours before the IST class start time is 100% free."
    },
    {
      q: "How does VidyaSetu verify its tutors?",
      a: "Every tutor goes through Aadhaar identity verification, university degree/marksheet validation (IIT, NIT, AIIMS, DU, B.Ed), and a live 20-minute mock teaching evaluation."
    }
  ]
};
