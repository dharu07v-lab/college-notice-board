import { DemoAccountRecord, Notice, NoticeCategory, NoticePriority } from '../types/notice';

export const NOTICE_CATEGORIES: NoticeCategory[] = [
  'Academics',
  'Examinations',
  'Events',
  'Scholarships',
  'Placements',
  'Hostel & Campus',
  'Sports',
];

export const NOTICE_PRIORITIES: { value: NoticePriority; label: string }[] = [
  { value: 'urgent', label: 'Urgent' },
  { value: 'high', label: 'High' },
  { value: 'normal', label: 'Normal' },
  { value: 'low', label: 'Low' },
];

export const DEPARTMENTS: string[] = [
  'Computer Science & Engineering',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
  'Basic Sciences & Humanities',
  'Administration & Dean Office',
  'Training & Placement Cell',
];

export const AUDIENCE_OPTIONS: string[] = [
  'All Students & Faculty',
  'All Undergraduate Students',
  'Final Year Students',
  'First Year Students',
  'Postgraduate & Research Scholars',
  'Hostel Residents',
  'Computer Science & Engineering',
];

/**
 * Temporary in-memory sample accounts for frontend demonstration only.
 * No backend authentication service is connected.
 */
export const INITIAL_DEMO_ACCOUNTS: DemoAccountRecord[] = [
  {
    id: 'demo-student-1',
    fullName: 'Aarav Sharma',
    email: 'student@college.edu',
    password: 'password123',
    role: 'student',
    department: 'Computer Science & Engineering',
    identifier: 'CS-2024-042',
    semesterOrTitle: 'B.Tech • Semester 5',
  },
  {
    id: 'demo-admin-1',
    fullName: 'Dr. Meera Nair',
    email: 'admin@college.edu',
    password: 'password123',
    role: 'admin',
    department: 'Administration & Dean Office',
    identifier: 'FAC-108',
    semesterOrTitle: 'Dean of Student Affairs',
  },
];

/**
 * Temporary sample notices for frontend demonstration only.
 * Changes made during a session live in local React state until page refresh.
 */
export const INITIAL_SAMPLE_NOTICES: Notice[] = [
  {
    id: 'notice-101',
    title: 'End-Semester Examination Timetable Released (Winter 2026)',
    description:
      'The final timetable for all B.Tech, M.Tech, and BBA end-semester theory examinations is now published. Students must verify their registered course codes and report any timetable clashes to the Controller of Examinations office by December 4, 2026. Hall tickets will be issued only to students with at least 75% attendance.',
    category: 'Examinations',
    priority: 'urgent',
    publishedDate: '2026-11-29',
    eventDate: '2026-12-14',
    authorName: 'Prof. Rajesh Kulkarni',
    authorDepartment: 'Office of the Controller of Examinations',
    targetAudience: 'All Undergraduate Students',
    isPinned: true,
  },
  {
    id: 'notice-102',
    title: 'Merit-cum-Means Scholarship Renewal Deadline Extended',
    description:
      'In response to student requests, the submission window for Merit-cum-Means and State Post-Matric Scholarship renewal forms has been extended. Applicants should submit attested income certificates, previous semester grade sheets, and bank passbook copies at Counter 3 in the Academic Block.',
    category: 'Scholarships',
    priority: 'high',
    publishedDate: '2026-11-28',
    eventDate: '2026-12-08',
    authorName: 'Dr. Meera Nair',
    authorDepartment: 'Administration & Dean Office',
    targetAudience: 'All Students & Faculty',
    isPinned: true,
  },
  {
    id: 'notice-103',
    title: 'Campus Placement Drive: NovaTech & CloudGrid Systems',
    description:
      'NovaTech Solutions and CloudGrid Systems will conduct joint campus recruitment for Software Engineer and Associate Cloud Architect roles. Eligible final-year students with a minimum CGPA of 7.0 and zero active backlogs are required to register via the Placement Cell desk. Pre-placement talk starts at 9:30 AM in the Main Auditorium.',
    category: 'Placements',
    priority: 'high',
    publishedDate: '2026-11-27',
    eventDate: '2026-12-06',
    authorName: 'Ananya Verma',
    authorDepartment: 'Training & Placement Cell',
    targetAudience: 'Final Year Students',
    isPinned: false,
  },
  {
    id: 'notice-104',
    title: 'Annual TechFest "InnovateX 2026" — Call for Project Exhibits',
    description:
      'Student teams interested in showcasing hardware prototypes, AI/ML demos, or sustainable engineering models at InnovateX 2026 may submit their 1-page abstract. Top three teams from each department will receive prototyping grants and mentorship from alumni founders.',
    category: 'Events',
    priority: 'normal',
    publishedDate: '2026-11-25',
    eventDate: '2026-12-20',
    authorName: 'Dr. Siddharth Rao',
    authorDepartment: 'Computer Science & Engineering',
    targetAudience: 'All Students & Faculty',
    isPinned: false,
  },
  {
    id: 'notice-105',
    title: 'Central Library 24×7 Reading Hall Access During Exam Weeks',
    description:
      'The Central Library ground-floor reading hall and digital reference wing will remain open 24 hours a day starting December 5 through December 28. Students must carry their valid college ID cards for entry after 9:00 PM. Quiet study zones will be strictly enforced.',
    category: 'Academics',
    priority: 'normal',
    publishedDate: '2026-11-24',
    eventDate: '2026-12-05',
    authorName: 'Kavita Deshmukh',
    authorDepartment: 'Central Library & Academic Support',
    targetAudience: 'All Students & Faculty',
    isPinned: false,
  },
  {
    id: 'notice-106',
    title: 'Hostel Water Supply Maintenance & Wi-Fi Upgrade Schedule',
    description:
      'Scheduled overhead tank cleaning and Wi-Fi 6 access point installation will take place in Blocks A, B, and C this Sunday between 10:00 AM and 2:00 PM. Water supply and hostel corridor Wi-Fi may experience brief interruptions during this maintenance window.',
    category: 'Hostel & Campus',
    priority: 'urgent',
    publishedDate: '2026-11-29',
    eventDate: '2026-12-01',
    authorName: 'Warden Office',
    authorDepartment: 'Hostel & Campus Facilities',
    targetAudience: 'Hostel Residents',
    isPinned: false,
  },
  {
    id: 'notice-107',
    title: 'Inter-Departmental Athletics & Basketball Trials',
    description:
      'Selection trials for the college athletics, basketball, and badminton squads representing the institute at the Regional University Games will be held at the Sports Complex. Participants should report in proper sports kit 30 minutes prior to their scheduled slot.',
    category: 'Sports',
    priority: 'low',
    publishedDate: '2026-11-21',
    eventDate: '2026-12-09',
    authorName: 'Coach Vikram Singh',
    authorDepartment: 'Department of Physical Education',
    targetAudience: 'All Undergraduate Students',
    isPinned: false,
  },
  {
    id: 'notice-108',
    title: 'Spring 2027 Elective Course Pre-Registration Guidelines',
    description:
      'Pre-registration for open electives and department honors tracks for the upcoming Spring 2027 semester opens next week. Students are advised to review prerequisite requirements with their faculty advisors before locking their top three preferences.',
    category: 'Academics',
    priority: 'normal',
    publishedDate: '2026-11-20',
    eventDate: '2026-12-11',
    authorName: 'Academic Senate Office',
    authorDepartment: 'Administration & Dean Office',
    targetAudience: 'All Undergraduate Students',
    isPinned: false,
  },
];
