export type UserRole = 'student' | 'admin';

export type NoticeCategory =
  | 'Academics'
  | 'Examinations'
  | 'Events'
  | 'Scholarships'
  | 'Placements'
  | 'Hostel & Campus'
  | 'Sports';

export type NoticePriority = 'urgent' | 'high' | 'normal' | 'low';

export type SortOption = 'newest' | 'oldest' | 'priority';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  department: string;
  /** Roll number for students or Employee ID for admins */
  identifier: string;
  semesterOrTitle: string;
}

export interface DemoAccountRecord extends User {
  password: string;
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  category: NoticeCategory;
  priority: NoticePriority;
  publishedDate: string; // ISO date string YYYY-MM-DD
  eventDate?: string;    // Optional ISO date string YYYY-MM-DD
  authorName: string;
  authorDepartment: string;
  targetAudience: string;
  isPinned: boolean;
  updatedAt?: string;
}

export interface NoticeFormData {
  title: string;
  description: string;
  category: NoticeCategory;
  priority: NoticePriority;
  eventDate: string;
  targetAudience: string;
  authorDepartment: string;
  isPinned: boolean;
}

export interface NoticeFilters {
  searchQuery: string;
  category: NoticeCategory | 'All';
  priority: NoticePriority | 'All';
  sortBy: SortOption;
  savedOnly: boolean;
  pinnedOnly: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
}
