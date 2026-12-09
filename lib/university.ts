export const navLinks = [
  { href: "#academics", label: "Academics" },
  { href: "#campuses", label: "Campuses" },
  { href: "#life", label: "Campus life" },
  { href: "#admissions", label: "Admissions" },
  { href: "#contact", label: "Contact" },
] as const;

export const rankings = [
  { figure: "301–350", label: "QS Asia band" },
  { figure: "15th", label: "Nationally in Pakistan" },
  { figure: "2nd", label: "Private universities in Sindh" },
  { figure: "285th", label: "QS Sustainability, Asia" },
] as const;

export const faculties = [
  {
    name: "Business Administration",
    summary:
      "Management education that started as the Asian Management Institute in 1998, now spanning finance, entrepreneurship, and analytics.",
    programs: ["BBA", "Accounting & Finance", "Entrepreneurship", "Digital Marketing"],
  },
  {
    name: "Engineering, Sciences & Technology",
    summary:
      "Computing and engineering programs built around labs, with pathways in software, artificial intelligence, security, and electrical engineering.",
    programs: ["Computer Science", "Software Engineering", "Artificial Intelligence", "Cyber Security"],
  },
  {
    name: "Health Sciences",
    summary:
      "Clinical and care-focused study across nursing, psychology, nutrition, and physical therapy.",
    programs: ["Nursing", "Clinical Psychology", "Human Nutrition", "Physical Therapy"],
  },
  {
    name: "Pharmacy",
    summary:
      "A faculty devoted to pharmacy education recognized through the Pharmacy Council of Pakistan.",
    programs: ["Pharmacy"],
  },
  {
    name: "Law",
    summary:
      "Legal study grounded in advocacy, ethics, and the standards of the Pakistan Bar Council’s legal education committee.",
    programs: ["Bachelor of Laws"],
  },
  {
    name: "Media Sciences",
    summary:
      "A private-sector pioneer in media education, with studios for advertising, animation, and film and television.",
    programs: ["Advertising", "Animation", "Film & TV", "AI & Digital Media"],
  },
  {
    name: "Arts, Design, Education & Social Sciences",
    summary:
      "Studios and seminars for fashion, language, education, and economics — including data-focused economics degrees.",
    programs: ["Fashion Design", "English", "Education", "Economics & Data Science"],
  },
] as const;

export const campuses = [
  {
    name: "M-9 Campus",
    city: "Karachi East",
    address: "Sector 8-B, Scheme 33, Deh Songal Tappu Gujro",
    detail: "A purpose-built, 13-storey campus with classrooms, labs, and study space under one roof.",
    phone: "(021) 111 114 772",
    featured: true,
  },
  {
    name: "Main Campus",
    city: "Karachi",
    address: "Shaheed-e-Millat Road, Phase 2, Defence View",
    detail: "The flagship city campus, home to media, business, nursing, and law programs.",
    phone: "(021) 111 264 264",
    featured: false,
  },
  {
    name: "Gulshan Campus",
    city: "Karachi",
    address: "4B, Block 7, Gulshan-e-Iqbal",
    detail: "A neighbourhood campus serving one of Karachi’s most populous districts.",
    phone: "(021) 111 114 772",
    featured: false,
  },
  {
    name: "North Campus",
    city: "Karachi",
    address: "Plot 204–205, Sector 7-B/1, North Karachi",
    detail: "A dedicated campus building with facilities for day-to-day study in North Karachi.",
    phone: "(021) 111 114 772",
    featured: false,
  },
  {
    name: "Airport Campus",
    city: "Karachi",
    address: "Gulshan-e-Amna, Faisal Cantonment",
    detail: "A modern campus along the Shahrah-e-Faisal corridor.",
    phone: "(021) 38771627",
    featured: false,
  },
  {
    name: "Hyderabad Campus",
    city: "Hyderabad",
    address: "Plot A-26, off Main Autobahn Road",
    detail: "Iqra’s Hyderabad home, extending the same academic standard beyond Karachi.",
    phone: "",
    featured: false,
  },
  {
    name: "Islamabad Campus",
    city: "Islamabad",
    address: "No. 5, Sector H-9",
    detail: "A capital-city campus with a full student life alongside the Karachi network.",
    phone: "",
    featured: false,
  },
  {
    name: "Chak Shahzad Campus",
    city: "Islamabad",
    address: "PIES Complex No. 6, Park Road, Tarlai Kalan",
    detail: "A seven-storey campus set in the green belt of Chak Shahzad.",
    phone: "",
    featured: false,
  },
] as const;

export const life = [
  {
    kicker: "Research",
    title: "1,580 publications. 19,463 citations.",
    body: "A recent five-year count published by the university, across disciplines taught on these campuses. More than 200 full-time faculty hold a PhD.",
  },
  {
    kicker: "Library",
    title: "40,000+ books, online.",
    body: "Every student is connected through the Student Information Center to instructors and an online library of over 40,000 books.",
  },
  {
    kicker: "Careers",
    title: "A placement office that stays involved.",
    body: "The Placement department runs job fairs and career events, and faculty help students look for roles before they graduate.",
  },
  {
    kicker: "Athletics",
    title: "Pool, gym, and a competitive sports tradition.",
    body: "Campuses include sports complexes with swimming and equipped gyms. Iqra teams have represented Pakistan at the Asian Games.",
  },
] as const;
