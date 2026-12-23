// All site content lives here. Edit this file; the components update themselves.

export const profile = {
  name: 'Ahmad Faqih Mudhohi',
  brand: 'mudhohi.dev',
  headline: 'Informatics Engineering Undergraduate | Software, Web & Data Enthusiast',
  subheadline: 'Informatics Engineering Student · Web Development, Data & AI',
  status: 'Open for Internships & Collaborations',
  location: 'West Jakarta, Indonesia',
  locationShort: 'West Jakarta, ID',
  email: 'fmudhohi11@gmail.com',
  photo: '/media/profile.webp',
  gpa: '3.72/4.00',
  languages: 'Indonesian (Native), English',
  intro:
    'Informatics Engineering undergraduate at Universitas Mercu Buana building web applications, database systems, machine learning and geospatial projects, backed by hands-on organizational leadership.',
  about:
    'Informatics Engineering undergraduate at Universitas Mercu Buana (GPA 3.72/4.00) with academic project experience in web application development, relational databases, machine learning, and geospatial analysis. Familiar with PHP, Laravel, Python, SQL, and Cisco networking fundamentals. Combines technical problem-solving with organizational leadership and operational coordination. Interested in software development, IT applications, and data-driven solutions.',
}

// Text in the 3D hero at the top of the page.
export const hero = {
  logo: ['Ahmad', 'Faqih'],
  headline: ['Ahmad', 'Faqih', 'Mudhohi'], // one big word per line, refracted by the cube
  tagline: ['Informatics student', 'building for', 'Web, Data & AI.'],
  cta: { label: 'View Projects', href: '#projects' },
  links: [
    { label: 'About', href: '#profile' },
    { label: 'Projects', href: '#projects' },
    { label: 'Play', href: '#play' },
    { label: 'Contact', href: '#contact' },
  ],
}

// Big words in the cube scene that closes the page.
export const contactStage = ['Let\'s', 'Connect']

export const socials = [
  { label: 'GitHub', icon: 'github', url: 'https://github.com/mudhohi' },
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/ahmad-faqih-mudhohi-3a87271a9/' },
  { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/faqihmdhh' },
]

export const navLinks = ['About', 'Skills', 'Projects', 'Experience', 'Awards', 'Certifications', 'Play', 'Contact']

export const education = {
  school: 'Universitas Mercu Buana',
  place: 'Jakarta, Indonesia',
  period: 'Sep 2023 – Present',
  program: 'Undergraduate Program in Informatics Engineering',
  coursework: [
    'Algorithms & Programming', 'Database Systems', 'Enterprise Web Programming', 'Computer Networking',
    'Human-Computer Interaction', 'Geographic Information Systems', 'Generative AI',
  ],
}

export const skills = [
  {
    title: 'Software & UI/UX',
    items: ['PHP', 'Laravel', 'JavaScript', 'HTML', 'C++', 'Figma', 'Wireframing', 'Interactive Prototyping', 'Open-Source Integration'],
  },
  {
    title: 'Databases & Data',
    items: ['SQL', 'PL/SQL', 'MySQL', 'MariaDB', 'Oracle Database', 'XAMPP', 'Python', 'pandas', 'GeoPandas', 'QGIS'],
  },
  {
    title: 'AI & Analytics',
    items: ['scikit-learn', 'Random Forest', 'CNN', 'RNN', 'LSTM', 'Predictive Modeling', 'NLP', 'IndoBERT', 'Streamlit', 'Folium'],
  },
  {
    title: 'IT Infrastructure & Networking',
    items: ['Cisco Networking Fundamentals', 'Network Topology Design', 'Technical Equipment Setup'],
  },
]

export const projectFilters = ['All', 'Web & Systems', 'AI & Data', 'Geospatial', 'Networking', 'UI/UX']

const github = 'https://github.com/mudhohi'

// `categories` must match names in projectFilters; a project can have several.
// `repo` is optional: a card shows its GitHub button only when the repository exists.
// `demo` is optional: the address of a running copy. `demoLabel` renames its button.
// `images` is optional: files in public/media/projects/, each with a "-thumb" copy.
const figure = (file, alt, caption) => ({
  src: `/media/projects/${file}.webp`,
  thumb: `/media/projects/${file}-thumb.webp`,
  alt,
  caption,
})

export const projects = [
  {
    title: 'Capstone LSTM – Stock Prediction Dashboard',
    status: 'In Development',
    description: 'Laravel and Livewire dashboard for four bank stocks (BBCA, BBRI, BBNI, BMRI), with predictions served by a Bidirectional LSTM model through FastAPI, plus watchlists and model metrics.',
    tags: ['Laravel', 'Python', 'LSTM', 'Web Dashboard'],
    categories: ['Web & Systems', 'AI & Data'],
    repo: `${github}/capstone-lstm`,
  },
  {
    title: 'Indonesian Sentiment Analysis – IndoBERT',
    description: 'Participated in a group project focused on fine-tuning IndoBERT for sentiment analysis and deployment.',
    tags: ['Python', 'IndoBERT', 'NLP'],
    categories: ['AI & Data'],
    repo: `${github}/analisis-sentiment-deployment-FineTuningINDOBERT`,
  },
  {
    title: 'SME Location Potential Classification Surabaya',
    description: 'Implemented a Random Forest classifier using QGIS-derived spatial features and purchasing power, with feature importance and shapefile export for mapping.',
    tags: ['Python', 'Random Forest', 'QGIS', 'GeoPandas'],
    categories: ['AI & Data', 'Geospatial'],
    repo: `${github}/uas-sig-spatial-rekomendasi-new-umkm-surabaya`,
    demo: 'https://uas-sig-nomor2-rekomendasi.streamlit.app/',
    images: [
      figure('surabaya-umkm-map', 'Map of Surabaya districts shaded green for high and red for low potential, with market and campus markers', 'Potential by district · © OpenStreetMap contributors'),
      figure('surabaya-umkm-importance', 'Bar chart of Random Forest feature importance, led by existing business density', 'Feature importance'),
    ],
  },
  {
    title: 'Street Vendor Accessibility Analysis – Malang',
    description: 'Created a Streamlit and Folium map of market accessibility using 3 km buffers, served and underserved vendor clusters, and proposed satellite markets.',
    tags: ['Python', 'Streamlit', 'Folium', 'GIS'],
    categories: ['Geospatial', 'AI & Data'],
    repo: `${github}/uas-sig-spatial-pkl-malang`,
    demo: 'https://uas-sig-spatial-pkl-malang.streamlit.app/',
    images: [figure('malang-pkl-map', 'Map of Malang with markets, their 3 km buffers, street vendor clusters inside and outside them, and proposed satellite markets', 'Market reach and blank spots · © OpenStreetMap contributors')],
  },
  {
    title: 'Kopi Kuylah – Cafe Point-of-Sale Application',
    description: 'Developed a simple cafe point-of-sale project for a generative AI course.',
    tags: ['Web App', 'POS', 'Generative AI'],
    categories: ['Web & Systems', 'AI & Data'],
    repo: `${github}/uas-generatif-ai-POS-CAFE`,
  },
  {
    title: 'Multi-Cashier Food & Beverage Management System',
    description: 'Developed a multi-cashier web application with sandbox payment gateway integration for order processing and digital payment validation.',
    tags: ['Web App', 'Payment Gateway', 'Database'],
    categories: ['Web & Systems'],
  },
  {
    title: 'Online Vegetable Marketplace – Oracle Database & PL/SQL',
    description: 'Designed normalized relational schemas and stored procedures for product catalogs and order processing.',
    tags: ['Oracle DB', 'SQL', 'PL/SQL'],
    categories: ['Web & Systems', 'AI & Data'],
  },
  {
    title: 'Car Rental Web Application',
    description: 'Configured the database for a PHP car rental app based on the Codekop rental application by Fauzan Falah, with vehicle catalog, booking, payment confirmation and admin management on MariaDB and XAMPP.',
    tags: ['PHP', 'MariaDB', 'XAMPP'],
    categories: ['Web & Systems'],
    repo: `${github}/car-rental-web-application`,
    images: [
      figure('car-rental-catalog', 'Vehicle catalog with three cars, daily rates and booking buttons', 'Catalog'),
      figure('car-rental-booking', 'Booking form beside the selected car', 'Booking'),
      figure('car-rental-payment', 'Booking details with payment instructions', 'Payment'),
      figure('car-rental-admin-vehicles', 'Admin table of vehicles with edit and delete actions', 'Admin: vehicles'),
    ],
  },
  {
    title: 'Two-Building Network Design – Cisco Packet Tracer',
    description: 'Group project: a Packet Tracer topology for departments on three floors across two buildings, with a multilayer switch, four access switches, two routers configured with RIP, a DHCP server and three wireless access points.',
    tags: ['Cisco', 'Networking', 'Topology'],
    categories: ['Networking'],
    images: [figure('network-design-topology', 'Topology diagram of the network across Building A and Building B', 'Topology redrawn from the Packet Tracer file')],
  },
  {
    title: 'Burger Restaurant Mobile Ordering – Figma',
    description: 'Designed low-fidelity wireframes and interactive high-fidelity prototypes with accessibility and responsive layout considerations.',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    categories: ['UI/UX'],
    demo: 'https://www.figma.com/proto/D7hEazBTCyDCdp8WLGMMwT/UI-uX?node-id=26-112&t=0mcyPrupS7YVLdq8-1',
    demoLabel: 'Figma prototype',
    images: [figure('burger-go-screens', 'Four screens of the Burger Go app: welcome, menu, burger customization and order status', 'Burger Go prototype screens')],
  },
  {
    title: 'Premium Account Marketplace – C++',
    description: 'Built a terminal-based application with an interactive catalog for selecting and purchasing digital subscriptions.',
    tags: ['C++', 'CLI'],
    categories: ['Web & Systems'],
  },
]

// Skills are linked to the projects whose tags mention them. Aliases cover different spellings.
const skillAliases = {
  'Oracle Database': 'Oracle DB',
  'Interactive Prototyping': 'Prototyping',
  Wireframing: 'Prototyping',
  'Cisco Networking Fundamentals': 'Cisco',
  'Network Topology Design': 'Topology',
}
export const projectsUsing = (skill) => projects.filter((p) => p.tags.includes(skillAliases[skill] ?? skill))

// Images live in public/media/. Each one has a full-size file and a "-thumb" file.
const photo = (file, alt, caption) => ({
  src: `/media/photos/${file}.webp`,
  thumb: `/media/photos/${file}-thumb.webp`,
  alt,
  caption,
})

const certificate = (file, caption, date, number, label) => ({
  src: `/media/certificates/${file}.webp`,
  thumb: `/media/certificates/${file}-thumb.webp`,
  alt: `Certificate: ${caption}, ${date}`,
  caption,
  date,
  number,
  label,
})

// Certificates earned through MBEC, newest first.
export const mbecCertificates = {
  seminar2026: certificate('english-event-2026-seminar', 'English Event 2026 – International Seminar Committee', '9–11 June 2026', 'AC.12/012-002/CERT/VII/2026', 'Seminar certificate'),
  competition2026: certificate('english-event-2026-competition', 'English Event 2026 – National Competition Committee', '9–11 June 2026', 'AC.12/011-002/CERT/VII/2026', 'Competition certificate'),
  leadership2026: certificate('leadership-training-2026', 'Leadership Training Program – Committee', '28 March 2026', 'AC.12/011-055/CERT/VI/2026'),
  ppk2026: certificate('ppk-ormawa-2026', 'Winner – Internal PPK Ormawa', 'February 2026', '01-3-2/389-014/B/IV/2026', 'PPK Ormawa certificate'),
  openHouse2025: certificate('open-house-2025', 'Open Recruitment & Open House – Committee', '16 October 2025'),
  englishEvent2025: certificate('english-event-2025', 'English Event 2025 – Committee', '17–20 June 2025', '01-03/Sert/257-299/VII/2025'),
}

// Add a new organization as another object, or a new role at the top of `roles`.
// Optional per role: awards, photos, certificates, link.
export const experience = [
  {
    organization: 'Mercu Buana English Club (MBEC)',
    position: 'Member',
    period: '2024 – Present',
    roles: [
      {
        title: 'English Event – Warehouse Division',
        date: '9–11 Jun 2026',
        description: 'Coordinated equipment procurement, inventory tracking, and venue setup for event operations, serving on the committee for both the International Seminar and the National Competition.',
        photos: [
          photo('mbec-committee-group', 'Group photo of the MBEC committee in uniform in a meeting room', 'MBEC Committee Day 1'),
          photo('mbec-committee-hall', 'Four Warehouse Division members in uniform in an auditorium', 'Warehouse Members'),
        ],
        certificates: [mbecCertificates.seminar2026, mbecCertificates.competition2026],
      },
      {
        title: 'Leadership Training Program – Person in Charge, Warehouse Division',
        date: '28 Mar 2026',
        description: 'Led equipment procurement, borrowing permits, asset inventory, and resource allocation for the leadership training program.',
        awards: ['Star of the Event', 'Best Group, Warehouse Division'],
        photos: [photo('mbec-ltp-2026', 'Committee members in front of the Leadership Training Program banner', 'Leadership Training Program')],
        certificates: [mbecCertificates.leadership2026],
      },
      {
        title: 'PPK Ormawa Proposal Development – Team Member',
        date: 'Feb 2026',
        description: 'Collaborated on a community empowerment proposal that won the internal university PPK Ormawa selection and received institutional backing.',
        awards: ['Winner, Internal PPK Ormawa'],
        certificates: [mbecCertificates.ppk2026],
      },
      {
        title: 'Open Recruitment & Open House – Warehouse & Technician Division',
        date: '16 Oct 2025',
        description: 'Managed recruitment booth equipment, configured Zoom interviews, and operated presentation equipment during the Open House.',
        certificates: [mbecCertificates.openHouse2025],
      },
      {
        title: 'English Event – Field Division',
        date: '17–20 Jun 2025',
        description: 'Secured room permits and allocated venues for competitions, seminars, and weekly meetings.',
        photos: [photo('english-event-2025-committee', 'MBEC members in brown uniforms posing with claw gestures outside a building at night', 'English Event 2025 committee')],
        certificates: [mbecCertificates.englishEvent2025],
      },
    ],
  },
  {
    organization: 'Universitas Mercu Buana',
    position: 'Committee',
    period: 'November 2026',
    roles: [
      {
        title: 'Karnaval UMB 2026 – Liaison Officer',
        date: '25–26 Nov 2026',
        description: "Guided visiting students from SMAN 87 Jakarta (Day 1) and SMAN 108 Jakarta (Day 2) during the university's 41st anniversary: managed schedules and campus tours, introduced academic programs and facilities, and answered questions about starting university life.",
        link: { label: 'LinkedIn post', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7538264687210024960/' },
        photos: [
          photo('karnaval-day1-selfie', 'Group selfie with visiting high school students at Karnaval UMB', 'Day 1 · SMAN 87'),
          photo('karnaval-day1-booth', 'Visiting students posing at an international culture booth', 'Day 1 · Culture booth'),
          photo('karnaval-day2-mirror', 'Visiting students taking a mirror photo at a carnival installation', 'Day 2 · SMAN 108'),
          photo('karnaval-day2-photobooth', 'Photo booth screen showing a group of visiting students', 'Day 2 · Photo booth'),
        ],
      },
    ],
  },
]

// Recognition posters live in public/media/awards/ (full size plus "-thumb").
const poster = (file, alt, caption) => ({
  src: `/media/awards/${file}.webp`,
  thumb: `/media/awards/${file}-thumb.webp`,
  alt,
  caption,
})

// The first award is shown large; the rest form the grid below it.
export const awards = [
  {
    title: 'Winner, Internal PPK Ormawa',
    context: 'Universitas Mercu Buana, February 2026',
    description: "Won the university's internal selection for PPK Ormawa (Program Penguatan Kapasitas Organisasi Kemahasiswaan) as part of the MBEC team.",
    image: mbecCertificates.ppk2026,
  },
  {
    title: 'Star of the Event',
    context: 'Warehouse Division, Leadership Training Program 2026',
    image: poster('ltp-2026-star', 'Star of the Event poster showing Ahmad Faqih Mudhohi of the Warehouse Division', 'Star of the Event, LTP 2026'),
  },
  {
    title: 'Best Group',
    context: 'Warehouse Division, Leadership Training Program 2026',
    description: 'Recognized as Warehouse Division PIC for operational efficiency, resource allocation, and team performance.',
    image: poster('ltp-2026-best-group', 'Best Group poster showing the seven members of the Warehouse Division', 'Best Group, LTP 2026'),
  },
  {
    title: 'Warehouse Division MOTM',
    context: 'Mercu Buana English Club',
    tags: ['Efficient at work', 'Trusted', 'Excellent participation'],
    image: poster('motm-warehouse', 'Warehouse Division MOTM poster', 'Warehouse Division MOTM'),
  },
  {
    title: 'Scrabble Division MOTM',
    context: 'Mercu Buana English Club',
    tags: ['Quick to grasp new concepts', 'Most Active', 'Enthusiastic during games'],
    image: poster('motm-scrabble', 'Scrabble Division MOTM poster', 'Scrabble Division MOTM'),
  },
]

export const certifications = [
  {
    title: 'Data Analytics Foundations: Turn Data into Insights',
    issuer: 'IBM / Coursera',
    year: '2026',
    // An "image" also puts the certificate on the 3D ring.
    image: certificate('data-analytics-foundations-2026', 'Data Analytics Foundations – IBM / Coursera', '27 September 2026', 'GCN69TOGDJNL', 'Coursera certificate'),
    link: { label: 'Verify on Coursera', url: 'https://www.coursera.org/account/accomplishments/verify/GCN69TOGDJNL' },
  },
  {
    title: 'Data Analysis with Python: From Raw Data to Insights',
    issuer: 'IBM / Coursera',
    year: '2026',
    image: certificate('data-analysis-with-python-2026', 'Data Analysis with Python – IBM / Coursera', '13 January 2026', '8CXDCCZ54SOM', 'Coursera certificate'),
    link: { label: 'Verify on Coursera', url: 'https://www.coursera.org/account/accomplishments/verify/8CXDCCZ54SOM' },
  },
  {
    title: 'Applied Generative AI & NLP with Python',
    issuer: 'Packt / Coursera',
    year: '2026',
    image: certificate('generative-ai-nlp-python-2026', 'Applied Generative AI & NLP with Python – Packt / Coursera', '13 January 2026', '69CSG4SOIM9Q', 'Coursera certificate'),
    link: { label: 'Verify on Coursera', url: 'https://www.coursera.org/account/accomplishments/verify/69CSG4SOIM9Q' },
  },
  {
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    image: certificate('ccna-introduction-to-networks-2025', 'CCNA: Introduction to Networks – Cisco Networking Academy', '23 May 2025'),
  },
  {
    title: 'Understanding Artificial Intelligence',
    issuer: 'DataCamp, 2-hour course',
    year: '2024',
    image: certificate('understanding-ai-2024', 'Understanding Artificial Intelligence – DataCamp', '21 November 2024', '#37,428,936', 'DataCamp certificate'),
    link: { label: 'Verify on DataCamp', url: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/fed9af160debd4c33e92932955d2cb227ab74b2e' },
  },
  // Optional per certification: year, image, link (public page that proves it).
  { title: 'Database Design and Programming with SQL', issuer: 'Oracle Academy', year: '2024' },
]
