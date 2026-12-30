import slide1 from "../assets/slide_image1.webp";
import slide2 from "../assets/slide_image_2.webp";
import slide3 from "../assets/slide_image_3.webp";
import slide4 from "../assets/slide_image_4.webp";
import slide5 from "../assets/slide_image_5.webp";
import slide6 from "../assets/slide_image_6.webp";
import smallBatchImg from "../assets/small.jpg";
import smartClass1 from "../assets/smart_class_1.jpg";
import smartClass2 from "../assets/smart_class_2.jpg";
import smartClass3 from "../assets/smart_class_3.jpg";

export const BRAND = {
  name: "Learners Point",
  fullName: "Learners Point Coaching Centre",
  tagline: "Illuminating Minds Since 2010",
  founded: 2010,
  city: "Lucknow",
  address:
    "Saryu Enclave, Awadh Vihar Yojna, Lucknow, Sevai, Uttar Pradesh 226002",
  shortAddress: "Saryu Enclave, Awadh Vihar Yojna, Lucknow",
  phonePrimary: "+91 79913 03202",
  phonePrimaryHref: "tel:+917991303202",
  email: "learnerspoint202@gmail.com",
  enrollmentEmail: "aishwaryagupta62601@gmail.com",
  upiId: "aishwaryagupta62601@okicici",
  whatsappHref: "https://wa.me/917991303202",
  mapsLink: "https://maps.app.goo.gl/pBESG9QJMDc7cBA8A",
  googleReviewsLink: "https://maps.app.goo.gl/pBESG9QJMDc7cBA8A",
  mapsEmbed:
    "https://maps.google.com/maps?q=Saryu+Enclave,+Awadh+Vihar+Yojna,+Sushant+Golf+City,+Lucknow,+Sevai,+Uttar+Pradesh+226002&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export const HERO_STATS = [
  { value: "16+", label: "Years of Excellence", note: "Est. 2010" },
  { value: "98%", label: "Board Success Rate", note: "CBSE & CISCE" },
  { value: "12:1", label: "Student-Mentor Ratio", note: "Small Batches" },
  { value: "1,500+", label: "Students Mentored", note: "Classes 1–12" },
];

export const MARQUEE_ITEMS = [
  "CBSE Board Excellence",
  "ICSE Curriculum Mastery",
  "Small Focused Batches",
  "Weekly Board-Pattern Tests",
  "One-on-One Doubt Clinics",
  "Parent Progress Insights",
  "Classes 1 to 12",
  "Awadh Vihar Yojna, Lucknow",
];

export const PROGRAMS = [
  {
    id: 6,
    code: "01",
    title: "CBSE & CISCE (ICSE/ISC) Alignment",
    short: "Always synced with the latest syllabus revisions, rubrics, and marking schemes.",
    detail:
      "Our lesson plans, question banks, and revision notes are updated each academic cycle to match CBSE and CISCE (ICSE/ISC) board requirements—ensuring students master both conceptual depth and answer-writing precision.",
    tag: "Curriculum",
    span: "md:col-span-3",
  },
  {
    id: 1,
    code: "02",
    title: "Weekly Tests",
    short: "Regular board-pattern assessments to measure retention and build exam composure.",
    detail:
      "Our weekly tests are designed to help students gauge their understanding of concepts taught during the week. Each assessment delivers immediate feedback, flags weak areas early, and mirrors CBSE & CISCE (ICSE/ISC) board examination patterns so final exams feel familiar.",
    tag: "Assessment",
    span: "md:col-span-2",
  },
  {
    id: 2,
    code: "03",
    title: "Regular Assignments",
    short: "Structured practice sets that reinforce every classroom concept through application.",
    detail:
      "Assignments blend foundational theory with analytical problem-solving. Carefully calibrated to be challenging yet achievable, they encourage independent thinking and keep students steadily ahead of their school syllabus.",
    tag: "Practice",
    span: "md:col-span-1",
  },
  {
    id: 3,
    code: "04",
    title: "Dedicated Doubt Solving",
    short: "Patient, concept-first mentoring so no question ever goes unanswered.",
    detail:
      "Dedicated doubt-clearing periods allow students to revisit tricky chapters without hesitation. Educators use visual analogies, step-by-step derivations, and alternate explanations until true clarity clicks.",
    tag: "Mentorship",
    span: "md:col-span-1",
  },
  {
    id: 4,
    code: "05",
    title: "Friendly Environment",
    short: "A warm, encouraging classroom culture built on respect and curiosity.",
    detail:
      "We believe confident learners grow in calm, supportive spaces. Our classrooms nurture mutual respect and active dialogue—reducing academic anxiety and helping every child speak up, ask questions, and enjoy learning.",
    tag: "Culture",
    span: "md:col-span-1",
  },
  {
    id: 5,
    code: "06",
    title: "Individual Attention",
    short: "Intentionally capped batch sizes so every learner's pace is respected.",
    detail:
      "With small groups, mentors recognize each student's strengths and learning style. Regular monitoring and optional one-on-one sessions give targeted reinforcement right when a student needs it most.",
    tag: "Personalization",
    span: "md:col-span-1",
  },
];

export const PILLARS = [
  {
    id: 1,
    code: "01",
    title: "Expert Tutors",
    subtitle: "Experienced subject specialists",
    description:
      "Dedicated educators who combine deep command across Mathematics, Science, Languages, and Social Studies with an empathetic, concept-first teaching style that adapts to each learner.",
    image: slide3,
    imagePosition: "object-top",
    metric: "10+ yrs",
    metricLabel: "avg. faculty experience",
    highlights: ["Maths & Science Mastery", "Concept-First Style", "Consistent Mentoring"],
  },
  {
    id: 2,
    code: "02",
    title: "Small Batches",
    subtitle: "Real seats, real attention",
    description:
      "Focused learning tables where no student hides in the back row—enabling lively dialogue, live classwork checking, and genuine rapport between mentor and learner.",
    image: smallBatchImg,
    imagePosition: "object-center",
    metric: "12:1",
    metricLabel: "student-to-mentor ratio",
    highlights: ["Capped Group Size", "Live Work Review", "Faster Doubt Solving"],
  },
  {
    id: 3,
    code: "03",
    title: "Progress Tracking",
    subtitle: "Transparent parent insights",
    description:
      "Parents stay clearly informed through consistent weekly test scores, assignment completion, and strengths-to-growth action plans before exams arrive.",
    metric: "Weekly",
    metricLabel: "performance check-ins",
    sampleReport: [
      { subject: "Mathematics", score: 92, delta: "+9%" },
      { subject: "Science", score: 88, delta: "+12%" },
      { subject: "English & Grammar", score: 90, delta: "+7%" },
    ],
    highlights: ["Weekly Scorecards", "Monthly Parent Reviews"],
  },
  {
    id: 4,
    code: "04",
    title: "Study Materials",
    subtitle: "Curated notes & mock papers",
    description:
      "Thoughtfully organized study packs aligned with CBSE & CISCE (ICSE/ISC) blueprints—concise theory notes, graded practice sheets, and full-length mock tests designed for stress-free revision.",
    metric: "CBSE/CISCE",
    metricLabel: "aligned question banks",
    resources: [
      { tag: "Notes", title: "Simplified Chapter Summaries", meta: "Key formulas & diagrams" },
      { tag: "Practice", title: "Graded Problem Worksheets", meta: "Step-by-step solved examples" },
      { tag: "Exams", title: "Full-Length Board Mocks", meta: "Latest marking scheme" },
    ],
    highlights: ["Updated Every Cycle", "Print & Digital Packs", "Exam-Pattern Aligned"],
  },
];

export const PROGRESS_METRICS = [
  { month: "Jan", score: 68, engagement: 65 },
  { month: "Feb", score: 72, engagement: 68 },
  { month: "Mar", score: 75, engagement: 72 },
  { month: "Apr", score: 79, engagement: 75 },
  { month: "May", score: 82, engagement: 80 },
  { month: "Jun", score: 87, engagement: 85 },
];

export const GALLERY_IMAGES = [
  {
    src: smartClass1,
    alt: "Students solving quadratic equations in front of the digital smartboard at Learners Point Coaching Centre",
    caption: "Interactive Smartboard Sessions",
    description: "Real-time quadratic derivations, diagrams, and guided practice right in front of every small-batch table.",
    tag: "Smart Class",
    objectPosition: "object-center",
    span: "lg:col-span-7",
    height: "h-[300px] sm:h-[340px] lg:h-[380px]",
  },
  {
    src: smartClass3,
    alt: "Students answering interactive quizzes on the wall-mounted digital smartboard",
    caption: "Live Digital Quizzes & Q&A",
    description: "Interactive classroom polls and concept checks keep every student engaged and confident before weekly tests.",
    tag: "Smart Class",
    objectPosition: "object-center",
    span: "lg:col-span-5",
    height: "h-[300px] sm:h-[340px] lg:h-[380px]",
  },
  {
    src: smartClass2,
    alt: "Two-room view of Learners Point classrooms with both traditional whiteboards and digital smartboard",
    caption: "Hybrid Learning Spaces",
    description: "Thoughtfully combining classic whiteboard practice with modern digital smartboard explanations.",
    tag: "Smart Class",
    objectPosition: "object-center",
    span: "lg:col-span-5",
    height: "h-[280px] lg:h-[300px]",
  },
  {
    src: slide2,
    alt: "Students studying together around the table at Learners Point Lucknow",
    caption: "Focused Small-Batch Study",
    description: "Bright, welcoming classrooms where students collaborate, solve problems, and grow confident together.",
    tag: "Classrooms",
    objectPosition: "object-center",
    span: "lg:col-span-7",
    height: "h-[280px] lg:h-[300px]",
  },
  {
    src: slide4,
    alt: "Smiling students working through notebooks during a coaching session",
    caption: "Joyful Learning Environment",
    description: "We blend academic discipline with warmth so students genuinely look forward to every session.",
    tag: "Community",
    objectPosition: "object-center",
    span: "lg:col-span-4",
    height: "h-[275px] lg:h-[290px]",
  },
  {
    src: smallBatchImg,
    alt: "Young learners focused on writing assignments at Learners Point",
    caption: "Strong Early Foundations",
    description: "Building neat writing habits, curiosity, and core numeracy early in primary and middle school.",
    tag: "Classrooms",
    objectPosition: "object-center",
    span: "lg:col-span-4",
    height: "h-[275px] lg:h-[290px]",
  },
  {
    src: slide1,
    alt: "Students celebrating at Learners Point Coaching Centre in front of the whiteboard",
    caption: "Celebrating Every Milestone",
    description: "From Children's Day to board exam achievements, we celebrate the people behind the scores.",
    tag: "Celebrations",
    objectPosition: "object-top",
    span: "lg:col-span-4",
    height: "h-[275px] lg:h-[290px]",
  },
  {
    src: slide3,
    alt: "Learners Point faculty and batch students together",
    caption: "Mentors Who Truly Care",
    description: "Close-knit teacher-student relationships built on encouragement, trust, and consistent guidance.",
    tag: "Faculty",
    objectPosition: "object-top",
    span: "lg:col-span-4",
    height: "h-[280px] lg:h-[300px]",
  },
  {
    src: slide5,
    alt: "Senior batch students standing together at Learners Point Lucknow",
    caption: "Senior Batch Scholars",
    description: "Focused board-exam cohorts preparing for CBSE & CISCE (ICSE/ISC) milestones with confidence and discipline.",
    tag: "Community",
    objectPosition: "object-top",
    span: "lg:col-span-4",
    height: "h-[280px] lg:h-[300px]",
  },
  {
    src: slide6,
    alt: "Senior batch celebrating together with teachers and cakes",
    caption: "A Second Home for Learners",
    description: "Friendships and mentorship memories that stay with our students long after board exams conclude.",
    tag: "Celebrations",
    objectPosition: "object-top",
    span: "lg:col-span-4",
    height: "h-[280px] lg:h-[300px]",
  },
];

export const FEATURED_COURSES = [
  {
    title: "Foundation Wing",
    grades: "Classes 1 – 5",
    description: "Gentle, concept-rich grounding in Maths, Science, English, and reading habits to spark lasting curiosity.",
    subjects: ["Mathematics", "EVS & Science", "English Grammar"],
  },
  {
    title: "Middle School",
    grades: "Classes 6 – 8",
    description: "Structured analytical thinking, weekly test discipline, and strong CBSE & CISCE (ICSE/ISC) syllabus alignment.",
    subjects: ["Maths & Algebra", "Integrated Science", "Social Studies"],
  },
  {
    title: "Board Excellence",
    grades: "Classes 9 – 12",
    description: "Intensive board-exam preparation, mock series, answer-writing workshops, and competitive foundations.",
    subjects: ["Physics & Chem", "Advanced Maths", "English & CS"],
  },
];

export const SMART_CLASS_FEATURES = {
  code: "07",
  tag: "Digital Learning",
  title: "Smart Classes",
  headline: "that turn abstract concepts into visual clarity.",
  image: smartClass1,
  imageAlt: "Students studying around a wooden table in front of the digital smartboard at Learners Point Coaching Centre",
  description:
    "Alongside personal table-side mentoring, our classrooms integrate an interactive wall-mounted digital smartboard—helping students grasp Maths derivations, Science diagrams, and live quizzes faster.",
  highlights: [
    {
      id: "visual",
      title: "Visual Concept Lessons",
      detail: "Animated walkthroughs and real-world examples for complex Maths, Physics, and Biology chapters.",
    },
    {
      id: "interactive",
      title: "Interactive Digital Board",
      detail: "Live problem-solving, step-by-step derivations, and instant annotation during every batch session.",
    },
    {
      id: "revision",
      title: "Revision-Ready Recaps",
      detail: "Clean digital summaries, diagram sheets, and live quiz practice ahead of weekly tests.",
    },
  ],
  tags: ["Digital Smartboard", "Live Quizzes", "Step-by-Step Math", "Exam Recaps"],
};

export const ACHIEVERS_DATA = [
  // Class X — CBSE Board Result 2024–2025
  { id: 1, name: "Riti Gupta", classLevel: "Class 10", board: "CBSE", batch: "2024–25", percentage: 96.8, rank: 1, achievements: ["Cohort Topper", "95%+ Scholar", "CBSE Board"] },
  { id: 2, name: "Nilapu Reddy", classLevel: "Class 10", board: "CBSE", batch: "2024–25", percentage: 95.6, rank: 2, achievements: ["95%+ Scholar", "CBSE Board"] },
  { id: 3, name: "Apoorva Bhusan", classLevel: "Class 10", board: "CBSE", batch: "2024–25", percentage: 94.6, rank: 3, achievements: ["90%+ Distinction", "CBSE Board"] },
  { id: 4, name: "Hasan", classLevel: "Class 10", board: "CBSE", batch: "2024–25", percentage: 90, rank: 4, achievements: ["90%+ Distinction", "CBSE Board"] },
  { id: 5, name: "Yuganshi Sahu", classLevel: "Class 10", board: "CBSE", batch: "2024–25", percentage: 81, rank: 5, achievements: ["First Division", "CBSE Board"] },

  // Class XII — Board Result 2024–2025
  { id: 6, name: "Vaishnavi", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 96.8, rank: 1, achievements: ["Cohort Topper", "95%+ Scholar", "Class XII"] },
  { id: 7, name: "Siddhant", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 96.2, rank: 2, achievements: ["95%+ Scholar", "Class XII"] },
  { id: 8, name: "Anjali", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 93, rank: 3, achievements: ["90%+ Distinction", "Class XII"] },
  { id: 9, name: "Aditya", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 92.6, rank: 4, achievements: ["90%+ Distinction", "Class XII"] },
  { id: 10, name: "Naina", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 90, rank: 5, achievements: ["90%+ Distinction", "Class XII"] },
  { id: 11, name: "Astha", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 84, rank: 6, achievements: ["First Division", "Class XII"] },
  { id: 12, name: "Ananya", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 84, rank: 6, achievements: ["First Division", "Class XII"] },
  { id: 13, name: "Hridayanshu", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 79, rank: 8, achievements: ["First Division", "Class XII"] },
  { id: 14, name: "Suraj", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 78, rank: 9, achievements: ["First Division", "Class XII"] },
  { id: 15, name: "Prakriti", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 77.6, rank: 10, achievements: ["First Division", "Class XII"] },
  { id: 16, name: "Vipin", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 73.2, rank: 11, achievements: ["Board Merit", "Class XII"] },
  { id: 17, name: "Abhishek", classLevel: "Class 12", board: "Board Result", batch: "2024–25", percentage: 70, rank: 12, achievements: ["Board Merit", "Class XII"] },

  // Class X — Previous Batch
  { id: 18, name: "Kushagra Khare", classLevel: "Class 10", board: "Board Result", batch: "Alumni Batch", percentage: 92, rank: 1, achievements: ["Cohort Topper", "90%+ Distinction", "Class X"] },
  { id: 19, name: "Preksha Mahobe", classLevel: "Class 10", board: "Board Result", batch: "Alumni Batch", percentage: 91, rank: 2, achievements: ["90%+ Distinction", "Class X"] },
  { id: 20, name: "Pratha Mahobe", classLevel: "Class 10", board: "Board Result", batch: "Alumni Batch", percentage: 90, rank: 3, achievements: ["90%+ Distinction", "Class X"] },
  { id: 21, name: "Aman Gupta", classLevel: "Class 10", board: "Board Result", batch: "Alumni Batch", percentage: 82, rank: 4, achievements: ["First Division", "Class X"] },
  { id: 22, name: "Neeraj Sahu", classLevel: "Class 10", board: "Board Result", batch: "Alumni Batch", percentage: 81, rank: 5, achievements: ["First Division", "Class X"] },
  { id: 23, name: "Janhvi Sahu", classLevel: "Class 10", board: "Board Result", batch: "Alumni Batch", percentage: 80, rank: 6, achievements: ["First Division", "Class X"] },

  // Class XII — Previous Batch
  { id: 24, name: "Nidhi Srivastava", classLevel: "Class 12", board: "Board Result", batch: "Alumni Batch", percentage: 95, rank: 1, achievements: ["Cohort Topper", "95%+ Scholar", "Class XII"] },
  { id: 25, name: "Anagha", classLevel: "Class 12", board: "Board Result", batch: "Alumni Batch", percentage: 92.4, rank: 2, achievements: ["90%+ Distinction", "Class XII"] },
  { id: 26, name: "Sachin Sahu", classLevel: "Class 12", board: "Board Result", batch: "Alumni Batch", percentage: 81, rank: 3, achievements: ["First Division", "Class XII"] },
];

export const PROGRAM_TABS = {
  programs: [
    "Elementary Education (Classes 1–5)",
    "Middle School Excellence (Classes 6–8)",
    "High School Preparation (Classes 9–10)",
    "College Readiness (Classes 11–12)",
    "Competitive Exam Coaching",
  ],
  subjects: [
    "Mathematics",
    "Science (Physics, Chem, Bio)",
    "English & Literature",
    "Social Studies",
    "Computer Science",
  ],
  workshops: [
    "Public Speaking",
    "Critical Thinking",
    "Scientific Research",
    "Creative Writing",
    "Robotics & Coding",
  ],
};

export const UPCOMING_EVENTS = [
  {
    title: "Parent-Teacher Progress Review",
    date: "Monthly · Saturday Sessions",
    location: "Saryu Enclave Campus & Online",
    description: "One-on-one review of weekly test insights and growth plans.",
  },
  {
    title: "Annual Science & Project Showcase",
    date: "Spring Academic Term",
    location: "Main Learning Hall",
    description: "Student experiments, working models, and presentations.",
  },
  {
    title: "Summer Learning & Bridge Camp",
    date: "May – June Sessions",
    location: "Saryu Enclave Campus",
    description: "Concept strengthening, creative workshops, and Olympiad prep.",
  },
];

// Verified Google Reviews from Learners Point Coaching Centre's Google Business Profile
export const GOOGLE_REVIEWS_META = {
  overallRating: "5.0",
  totalReviews: 88,
};

export const TESTIMONIALS = [
  {
    quote:
      "Sir explains Math and Science very clearly. I understand topics in class that were hard before. Doubts are solved patiently and tests are taken weekly. Best tuition for Class 1–10. Highly recommended.",
    author: "Nilam Kumari",
    role: "4 reviews · Google Verified",
    date: "7 months ago",
    rating: 5,
    source: "Google Review",
  },
  {
    quote:
      "It has been an absolute pleasure being taught by Sir. What really sets him apart is his belief in his students—his way of delivering knowledge has instilled in me that practice is the key. I'm beyond grateful for the support and mentorship.",
    author: "Vaishnavi Sharma",
    role: "Student · Google Verified",
    date: "9 months ago",
    rating: 5,
    source: "Google Review",
  },
  {
    quote:
      "My experience at this coaching has been good. Sir explains the topics in a simple and easy way. He also clears our doubts and helps us understand difficult topics. Overall, I am happy with the teaching and learning experience.",
    author: "Deepika Jain",
    role: "Student · Google Verified",
    date: "2 months ago",
    rating: 5,
    source: "Google Review",
  },
  {
    quote:
      "This coaching is very good. Sir explains the topics in a simple way and clears all the doubts. The environment for studying is also very positive. I really like the teaching style and support regarding my career.",
    author: "Hanshika Jain",
    role: "Student · Google Verified",
    date: "9 months ago",
    rating: 5,
    source: "Google Review",
  },
  {
    quote:
      "From the last 6 months my elder son is taking guidance from Rohit sir and now he is improving positively in his studies.",
    author: "Sonal Bhatt",
    role: "Parent · 5 reviews on Google",
    date: "9 months ago",
    rating: 5,
    source: "Google Review",
  },
];

export const PAYMENT_PURPOSE_OPTIONS = [
  "Monthly Tuition Fee",
  "Admission / Seat Booking",
  "Subject-Wise Fee",
  "Study Material / Test Series",
  "Other Payment",
];

export const CLASS_OPTIONS = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);

export const BOARD_OPTIONS = ["CBSE", "ICSE", "State / Other"];

export const BATCH_OPTIONS = [
  "Morning Batch",
  "Afternoon Batch",
  "Evening Batch",
  "Flexible / Discuss on Call",
];

export const UPI_APPS = ["Google Pay", "PhonePe", "Paytm", "BHIM / Bank App"];

export const INITIAL_FEE_STUDENTS = [
  { id: 1, name: "Sarah Johnson", grade: "3rd Grade", feeAmount: 250, paid: true, dueDate: "2025-04-15", paymentDate: "2025-04-10" },
  { id: 2, name: "Michael Chen", grade: "5th Grade", feeAmount: 250, paid: true, dueDate: "2025-04-15", paymentDate: "2025-04-12" },
  { id: 3, name: "Priya Patel", grade: "2nd Grade", feeAmount: 250, paid: false, dueDate: "2025-04-15", paymentDate: null },
  { id: 4, name: "James Wilson", grade: "4th Grade", feeAmount: 250, paid: false, dueDate: "2025-04-15", paymentDate: null },
  { id: 5, name: "Emma Rodriguez", grade: "1st Grade", feeAmount: 250, paid: true, dueDate: "2025-04-15", paymentDate: "2025-04-01" },
  { id: 6, name: "Noah Kim", grade: "Kindergarten", feeAmount: 200, paid: false, dueDate: "2025-04-15", paymentDate: null },
  { id: 7, name: "Olivia Taylor", grade: "3rd Grade", feeAmount: 250, paid: true, dueDate: "2025-04-15", paymentDate: "2025-04-14" },
  { id: 8, name: "William Davis", grade: "5th Grade", feeAmount: 250, paid: false, dueDate: "2025-04-15", paymentDate: null },
  { id: 9, name: "Sophia Martinez", grade: "4th Grade", feeAmount: 250, paid: true, dueDate: "2025-04-15", paymentDate: "2025-03-30" },
  { id: 10, name: "Ethan Thompson", grade: "2nd Grade", feeAmount: 250, paid: false, dueDate: "2025-04-15", paymentDate: null },
];
