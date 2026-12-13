import type {
  Department,
  InitiativeLevel,
  PartnershipOpportunity,
  Programme,
  TimelinePhase,
} from '../types';

export const OFFICIAL_ADDRESS = {
  name: 'IPDS Academy',
  lines: [
    'No. 4(2), First Floor, New Natarajapuram,',
    'Rani Anna Nagar, Arumbakkam,',
    'Chennai – 600 106, Tamil Nadu, India.',
  ],
};

export const OFFICIAL_CONTACT = {
  officeNumber: '+91 9751597775',
  contactNumber: '+91 9751697775',
  email: 'Ipdsacademy.edu@gmail.com',
};

export const WHAT_IS_IPDS = {
  heading: 'What Is IPDS Academy?',
  lead: 'IPDS Academy is an initiative dedicated to educating, empowering and guiding young people towards a better future and a responsible society.',
  body: 'Our vision goes beyond education and employment. We believe every youngster should have access to education, opportunities to build a career, awareness of environmental protection and knowledge of politics and democracy.',
  mottoTitle: 'EDUCATE • EMPLOY • PROTECT • EMPOWER',
  mottoPoints: [
    'Educate every youngster.',
    'Create employment opportunities for everyone.',
    'Protect our environment and natural resources.',
    'Empower every youngster with political and democratic knowledge.',
  ],
  visionLine:
    'An Educated, Employed, Environmentally Responsible and Politically Aware Society.',
};

export const FOUR_CORE_MISSIONS = [
  {
    number: '1',
    title: 'Education for Everyone',
    description:
      'To promote education, skill development and knowledge among all young people, regardless of their background.',
  },
  {
    number: '2',
    title: 'Employment for Everyone',
    description:
      'To guide and support educated youth in accessing suitable employment opportunities and building a successful career.',
  },
  {
    number: '3',
    title: 'Protect Our Environment',
    description:
      'To create environmental awareness among youngsters and encourage responsible actions such as saving water, protecting trees, reducing pollution and keeping our Earth clean.',
  },
  {
    number: '4',
    title: 'Political and Democratic Awareness for Everyone',
    description:
      "To educate every youngster about Indian politics, the Constitution, democracy, governance, citizens' rights and responsibilities, enabling them to become informed and responsible citizens.",
  },
];

export const FOCUS_AREAS = [
  {
    title: 'Indian Constitution',
    description:
      'Building deep awareness of constitutional history, fundamental rights, duties, and federal principles.',
  },
  {
    title: 'Political Education',
    description:
      'Strengthening civic literacy around parliamentary democracy, governance, and public institutions.',
  },
  {
    title: 'Electoral Awareness',
    description:
      'Promoting informed voter participation, electoral processes, and transparency in democratic life.',
  },
  {
    title: 'Leadership Development',
    description:
      'Nurturing ethical, accountable, and service-oriented leaders across communities and youth.',
  },
  {
    title: 'Public Administration',
    description:
      'Understanding how central, state, district, and local governance systems deliver public services.',
  },
  {
    title: 'Research and Policy Studies',
    description:
      'Encouraging independent academic inquiry into governance, legislation, and inclusive public policy.',
  },
];

export const NATIONAL_MISSION_PILLARS = [
  {
    level: 'National-Level Educational Development',
    description:
      'Establishing core academic departments, curriculum standards, research frameworks, and digital learning infrastructure.',
  },
  {
    level: 'State-Level Educational Coordination',
    description:
      'Coordinating regional-language learning resources, state-level studies, and institutional partnerships across states.',
  },
  {
    level: 'District-Level Community Programmes',
    description:
      'Delivering grassroots workshops, student programmes, and civic awareness activities with local community partners.',
  },
];

export const CORE_OBJECTIVES = [
  'Promote awareness of the Constitution of India.',
  'Educate citizens about democratic institutions.',
  'Develop knowledge of Parliament and State Legislatures.',
  'Improve understanding of government administration.',
  'Encourage ethical and responsible leadership.',
  "Promote women's participation in democratic institutions.",
  'Support educational opportunities for rural youth.',
  'Develop educational materials in regional Indian languages.',
];

export const GUIDING_VALUES = [
  {
    title: 'Integrity',
    description: 'Upholding honesty, academic rigour, and ethical conduct in every initiative.',
  },
  {
    title: 'Equality',
    description: 'Ensuring inclusive access to civic and leadership education for all sections of society.',
  },
  {
    title: 'Transparency',
    description: 'Operating with clarity, accountability, and openness in our educational mission.',
  },
  {
    title: 'Democracy',
    description: 'Strengthening constitutional values, dialogue, and responsible civic participation.',
  },
  {
    title: 'Education',
    description: 'Empowering citizens through structured, accessible, and research-informed learning.',
  },
  {
    title: 'Social Responsibility',
    description: 'Fostering a culture of public service and constructive contribution to community life.',
  },
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'constitution',
    name: 'Indian Constitution and Constitutional Law',
    topics:
      'Constitutional history, Preamble, Fundamental Rights, Directive Principles, Fundamental Duties, amendments and federal structure.',
    objectives: [
      'Understand the historical evolution and philosophical foundations of the Constitution of India.',
      'Analyse Fundamental Rights, Directive Principles of State Policy, and Fundamental Duties in daily civic life.',
      'Examine the federal distribution of powers and constitutional amendment procedures.',
    ],
    modules: [
      'Making of the Indian Constitution & Preamble',
      'Fundamental Rights, Writs & Constitutional Remedies',
      'Directive Principles & Fundamental Duties',
      'Centre–State Relations & Amendment Framework',
    ],
  },
  {
    id: 'political-system',
    name: 'Indian Political System',
    topics:
      'Parliamentary democracy, Union and State Governments, constitutional offices, ministers and legislatures.',
    objectives: [
      'Comprehend the structure and functioning of India’s parliamentary system at Union and State levels.',
      'Explore the roles of constitutional offices, legislatures, and the council of ministers.',
      'Understand legislative procedures, parliamentary committees, and accountability mechanisms.',
    ],
    modules: [
      'Parliamentary Democracy & Executive–Legislature Relations',
      'Union Government & Constitutional Offices',
      'State Legislatures & Federal Governance',
      'Law-Making Process & Parliamentary Committees',
    ],
  },
  {
    id: 'electoral-education',
    name: 'Electoral Education',
    topics:
      'Election Commission, electoral processes, voter education, electoral rights, election laws and transparency.',
    objectives: [
      'Learn the constitutional mandate and functioning of the Election Commission of India.',
      'Understand voter registration, electoral rolls, and responsible voting practices.',
      'Examine election laws, model code of conduct, and transparency in democratic elections.',
    ],
    modules: [
      'Election Commission & Electoral Administration',
      'Voter Rights, Registration & Participation',
      'Electoral Laws & Model Code of Conduct',
      'Transparency & Democratic Accountability',
    ],
  },
  {
    id: 'public-admin',
    name: 'Public Administration',
    topics:
      'Central, State and district administration, local government, Panchayat Raj, municipal administration and public services.',
    objectives: [
      'Gain clarity on administrative structures across central, state, and district levels.',
      'Study the 73rd and 74th Constitutional Amendments on Panchayat Raj and municipal governance.',
      'Understand citizen-centric public service delivery and grievance redressal mechanisms.',
    ],
    modules: [
      'Foundations of Indian Public Administration',
      'District Administration & Public Service Delivery',
      'Panchayat Raj & Rural Local Governance',
      'Urban Local Bodies & Municipal Administration',
    ],
  },
  {
    id: 'leadership-ethics',
    name: 'Political Leadership and Ethics',
    topics:
      'Leadership, accountability, ethical decisions, conflict resolution, communication and integrity.',
    objectives: [
      'Cultivate ethical decision-making frameworks for public and community leadership.',
      'Develop constructive communication, public speaking, and conflict resolution skills.',
      'Strengthen personal accountability and service-oriented leadership habits.',
    ],
    modules: [
      'Principles of Ethical Public Leadership',
      'Accountability & Public Trust',
      'Conflict Resolution & Consensus Building',
      'Civic Communication & Public Speaking',
    ],
  },
  {
    id: 'economy-policy',
    name: 'Indian Economy and Public Policy',
    topics:
      'Economic development, budgets, public finance, welfare schemes, employment and rural development.',
    objectives: [
      'Understand how public budgets and fiscal policy shape national and state priorities.',
      'Evaluate welfare schemes, employment initiatives, and rural development programmes.',
      'Connect economic policy concepts to everyday citizen well-being.',
    ],
    modules: [
      'Introduction to Public Finance & Union/State Budgets',
      'Social Welfare & Inclusive Development Policies',
      'Employment, Skills & Livelihood Frameworks',
      'Rural Economy & Sustainable Development',
    ],
  },
  {
    id: 'international-relations',
    name: 'International Relations',
    topics:
      "India's foreign policy, United Nations, international organisations, neighbouring countries and global cooperation.",
    objectives: [
      "Examine the core principles and evolution of India's foreign policy.",
      'Understand the role of the United Nations and multilateral institutions.',
      'Analyse regional cooperation with neighbouring countries and global challenges.',
    ],
    modules: [
      "Foundations of India's Foreign Policy",
      'United Nations & Multilateral Organisations',
      'India and Neighbouring Countries',
      'Global Cooperation & Contemporary Diplomacy',
    ],
  },
  {
    id: 'women-youth',
    name: 'Women and Youth in Democracy',
    topics:
      "Women's participation, youth engagement, equal opportunities, social justice and inclusive governance.",
    objectives: [
      "Explore avenues to strengthen women's representation and leadership in public life.",
      'Encourage constructive youth participation in civic and community initiatives.',
      'Promote equal opportunities, social justice, and inclusive governance.',
    ],
    modules: [
      "Women's Representation & Leadership Pathways",
      'Youth Engagement & Civic Innovation',
      'Social Justice & Constitutional Equality',
      'Inclusive Governance & Community Action',
    ],
  },
];

export const PROGRAMMES: Programme[] = [
  {
    id: 'constitutional-awareness',
    title: 'Constitutional Awareness Programme',
    description:
      'Structured orientation on the Indian Constitution, fundamental rights, duties, and constitutional values for everyday citizens.',
    audience: 'College students, youth, and interested citizens',
    format: 'Proposed short-term certificate & workshop series (non-degree)',
    objectives: [
      'Build practical understanding of constitutional rights and responsibilities',
      'Encourage respectful civic dialogue grounded in constitutional principles',
    ],
  },
  {
    id: 'youth-leadership',
    title: 'Youth Leadership Development',
    description:
      'Interactive training designed to equip young citizens with ethical leadership, communication, and civic problem-solving skills.',
    audience: 'College & university students and young community leaders',
    format: 'Proposed cohort workshops & mentorship sessions',
    objectives: [
      'Develop ethical decision-making and public communication skills',
      'Prepare youth for constructive participation in democratic institutions',
    ],
  },
  {
    id: 'womens-leadership',
    title: "Women's Leadership Programme",
    description:
      "Focused capacity-building initiative supporting women's active participation in local governance, public life, and leadership roles.",
    audience: 'Women participants, students, and community representatives',
    format: 'Proposed regional-language seminars & leadership modules',
    objectives: [
      'Strengthen confidence and knowledge of democratic and local governance processes',
      'Foster peer networks for inclusive community leadership',
    ],
  },
  {
    id: 'electoral-literacy',
    title: 'Electoral Literacy Programme',
    description:
      'Educational sessions explaining voter rights, electoral procedures, the role of the Election Commission, and informed participation.',
    audience: 'First-time voters, college students, and community groups',
    format: 'Proposed awareness drives & interactive modules',
    objectives: [
      'Demystify voter registration and election processes',
      'Promote informed, ethical, and active electoral participation',
    ],
  },
  {
    id: 'public-admin-training',
    title: 'Public Administration Training',
    description:
      'Practical overview of central, state, district, and local administrative frameworks and citizen-focused public service delivery.',
    audience: 'Public administration learners, graduates, and civil society participants',
    format: 'Proposed structured non-degree training modules',
    objectives: [
      'Clarify how government departments, Panchayat Raj, and municipalities operate',
      'Improve understanding of public policy implementation and accountability',
    ],
  },
  {
    id: 'democracy-workshops',
    title: 'Democracy Awareness Workshops',
    description:
      'Accessible community and campus workshops exploring parliamentary democracy, legislative functioning, and civic responsibility.',
    audience: 'Schools, colleges, teachers, and civil society organisations',
    format: 'Proposed interactive workshops & seminars',
    objectives: [
      'Bridge the gap between textbook civics and real-world democratic institutions',
      'Encourage participatory learning through case discussions',
    ],
  },
  {
    id: 'rural-community',
    title: 'Rural Community Education',
    description:
      'Grassroots educational outreach in regional languages focusing on local self-governance, welfare awareness, and civic rights.',
    audience: 'Rural youth, community members, and local leaders',
    format: 'Proposed district-level community outreach programmes',
    objectives: [
      'Expand access to constitutional and governance literacy in rural areas',
      'Deliver learning materials in regional Indian languages',
    ],
  },
  {
    id: 'student-development',
    title: 'Student Development Programmes',
    description:
      'Co-curricular programmes for college and university students combining civic knowledge, analytical thinking, and leadership.',
    audience: 'Undergraduate and postgraduate students across disciplines',
    format: 'Proposed campus partnerships & non-degree certificate courses',
    objectives: [
      'Complement academic degrees with practical civic and leadership skills',
      'Encourage student-led research and community engagement',
    ],
  },
];

export const DIGITAL_FEATURES = [
  {
    title: 'Online Courses',
    description:
      'Structured non-degree courses covering Indian Constitution, governance, public policy, and democratic leadership.',
  },
  {
    title: 'Recorded Lectures',
    description:
      'Flexible, on-demand video lectures from subject educators so learners can study at their own pace.',
  },
  {
    title: 'Digital Classrooms',
    description:
      'Interactive virtual sessions enabling live discussions, Q&A, and collaborative civic learning.',
  },
  {
    title: 'E-Learning Materials',
    description:
      'Curated reading guides, constitutional summaries, and study resources accessible online.',
  },
  {
    title: 'Regional-Language Learning',
    description:
      'Planned educational content in regional Indian languages to make civic knowledge truly inclusive.',
  },
  {
    title: 'Online Assessments',
    description:
      'Self-paced quizzes and comprehension checks to reinforce constitutional and governance concepts.',
  },
  {
    title: 'Educational Webinars',
    description:
      'Live thematic webinars on legislative processes, public administration, and democratic participation.',
  },
  {
    title: 'Digital Certificates',
    description:
      'Completion certificates issued for completed non-degree courses and structured training programmes.',
  },
];

export const RESEARCH_AREAS = [
  {
    title: 'Parliamentary Research',
    description:
      'Studies on parliamentary procedures, legislative debates, committee functioning, and democratic oversight.',
  },
  {
    title: 'State Legislative Research',
    description:
      'Comparative analysis of state assemblies, legislative output, and federal coordination.',
  },
  {
    title: 'Public Policy Research',
    description:
      'Evidence-based evaluation of welfare, education, employment, and public service delivery policies.',
  },
  {
    title: 'Constitutional Studies',
    description:
      'Academic inquiry into constitutional principles, rights jurisprudence, and institutional evolution.',
  },
  {
    title: 'Local Governance',
    description:
      'Research on Panchayat Raj institutions, urban local bodies, and decentralised decision-making.',
  },
  {
    title: 'Rural Development',
    description:
      'Policy studies focused on rural infrastructure, livelihoods, and community empowerment.',
  },
  {
    title: "Women's Representation",
    description:
      'Examining pathways, barriers, and impact of women’s participation in democratic institutions.',
  },
  {
    title: 'Youth Participation in Democracy',
    description:
      'Understanding civic engagement, electoral awareness, and leadership aspirations among Indian youth.',
  },
];

export const INITIATIVE_LEVELS: InitiativeLevel[] = [
  {
    level: 'National',
    activities:
      'Establish the main academy, academic departments, research facilities and digital learning centre in Chennai.',
  },
  {
    level: 'State',
    activities:
      'Develop educational coordination centres, regional-language programmes, state studies and training.',
  },
  {
    level: 'District',
    activities:
      'Conduct workshops, student programmes, youth leadership activities and community education through local partners.',
  },
];

export const DEVELOPMENT_TIMELINE: TimelinePhase[] = [
  {
    year: 'Year 1',
    plan: 'Institutional establishment, curriculum development, faculty recruitment and initial programmes.',
  },
  {
    year: 'Year 2',
    plan: 'State-level expansion, regional-language curriculum, faculty training and scholarships.',
  },
  {
    year: 'Year 3',
    plan: 'District-level partnerships, rural programmes, women’s leadership and youth education.',
  },
  {
    year: 'Year 4',
    plan: 'Expansion across States and Union Territories, digital learning and national research.',
  },
  {
    year: 'Year 5',
    plan: 'Independent evaluation, impact assessment, curriculum improvements and sustainability planning.',
  },
];

export const PARTNERSHIP_OPPORTUNITIES: PartnershipOpportunity[] = [
  {
    title: 'Scholarship Sponsorships',
    description:
      'Support deserving students, rural youth, and women learners to participate in non-degree civic and leadership programmes.',
  },
  {
    title: 'Research Collaborations',
    description:
      'Co-develop independent policy studies, legislative research, and academic publications with IPDS Academy.',
  },
  {
    title: 'Educational Institutional Partnerships',
    description:
      'Partner with colleges, universities, and schools to host constitutional awareness workshops and student development modules.',
  },
  {
    title: 'Digital Learning Development',
    description:
      'Collaborate on accessible e-learning platforms, recorded lectures, and regional-language educational content.',
  },
  {
    title: 'Rural Education Initiatives',
    description:
      'Work alongside district and community partners to bring democratic and local governance education to rural communities.',
  },
];

export const ENQUIRY_TYPES = [
  'Student / Learner Enquiry',
  'Skill Development & Career Enquiry',
  'Business Development & Entrepreneurship',
  'Programme Registration Interest',
  'Institutional / Academic Partnership',
  'Research Collaboration',
  'General Enquiry',
];

export const SKILL_QUALIFICATIONS = [
  '8th Standard – Pass',
  '10th Standard – Pass',
  'ITI – Pass / Fail',
  'Diploma – Pass / Fail',
  'Any Degree – Pass / Fail',
  'B.E. / B.Tech – Pass / Fail',
];

export const SKILL_INDUSTRIES = [
  'Automobile Industries',
  'Manufacturing Industries',
  'Electrical and Electronics Industries',
  'Mechanical Industries',
  'Production and Assembly Units',
  'Logistics and Warehousing',
  'Quality Control and Inspection',
  'Retail and Sales',
  'Banking and Financial Services (based on eligibility)',
  'BPO and Customer Support',
  'Other Non-IT Industries',
];

export const SKILL_ELIGIBILITY_CRITERIA = [
  'Educational qualification and certificate verification',
  'Age requirements',
  'Basic technical and practical skills',
  'Communication skills',
  'Job-specific eligibility requirements',
  'Company interviews and selection procedures',
];

export const SKILL_ZERO_FEES = [
  'Registration Fee – None',
  'Placement Service Charge – None',
  'Consultancy Fee – None',
  'Hidden Charges – None',
  'Direct / Indirect Service Charges – None',
];

export const SKILL_WHO_CAN_APPROACH = [
  'Job-seeking youth from rural areas.',
  'Job-seeking youth from urban areas.',
  'ITI and Diploma holders.',
  'Degree and Engineering graduates.',
  'Freshers without work experience.',
  'Candidates from economically disadvantaged backgrounds who are looking for employment.',
  'Individuals who are actively searching for jobs.',
];

export const COMPETITIVE_EXAMS_LIST = [
  {
    name: 'TNPSC',
    detail: 'State public service commission exam preparation for Tamil Nadu government services.',
  },
  {
    name: 'UPSC',
    detail: 'Structured guidance and foundation coaching for civil services examinations.',
  },
  {
    name: 'Banking',
    detail: 'Focused training in quantitative aptitude, reasoning, English, and banking awareness.',
  },
  {
    name: 'Railway',
    detail: 'Targeted preparation for RRB and railway recruitment examinations.',
  },
  {
    name: 'NEET',
    detail: 'Rigorous coaching for medical entrance examination aspirants.',
  },
  {
    name: 'JEE',
    detail: 'Concept-driven training for engineering entrance examination aspirants.',
  },
];

export interface LeadershipProfile {
  name: string;
  role: string;
  subtitle: string;
  image: string;
  bio: string[];
}

export const LEADERSHIP_TEAM: LeadershipProfile[] = [
  {
    name: 'C. Thirunavukkarasu',
    role: 'Founder',
    subtitle: 'Lawyer • Political Strategist • Founder of IPDS',
    image: '/images/founder.jpg',
    bio: [
      'A man with a rare combination of purpose and passion, versatility and vision, academic and applied science, truth and talent, energy and experience—an on-the-field and off-the-field leader. World History stole his heart when he was a curious child, and the Tamil language penetrated deep into his blood. Both have driven his life to excellence when addressing day-to-day affairs of regional politics. Voracious reading and natural speaking ability have placed him in diverse leadership roles.',
      'Mentored by Loyola College Professor Mr. Rajanayagam and influenced by visionary political leaders throughout his life, he is a lawyer by profession and a politician by passion, with 26 years of experience in a major political party in Tamil Nadu. He grasped world politics and worked extensively in the field to understand every facet of local diplomacy. His unbiased political survey work under the name ‘Loyola College Karuthu Kannippu (Opinion Poll)’ from 2004 revolutionised the political campaign process, predicting outcomes nearly 95% of the time. IPDS (Indian Political Democracy Strategy) is his brainchild, born out of his tireless dedication to reviving Indian democracy at every level.',
    ],
  },
  {
    name: 'S. Saranya',
    role: 'General Secretary',
    subtitle: 'Trainer • Political Activist • Social Activist',
    image: '/images/general-secretary.jpg',
    bio: [
      'A dedicated teacher, political activist, and social activist with a rare combination of purpose and passion, versatility and vision, and academic dedication and field experience. Rooted in education and community service, her deep commitment to the Tamil language and social justice drives her work in addressing day-to-day affairs of regional politics and grassroots empowerment. Voracious reading, clarity of thought, and natural speaking ability have placed her in impactful leadership and mentoring roles.',
      'Working extensively in the field to understand local communities, women’s representation, and youth development, she bridges classroom education with active civic and social engagement. As General Secretary of IPDS Academy, she channels her experience as an educator and activist into expanding constitutional awareness, ethical leadership training, and democratic participation at every level of society.',
    ],
  },
];

