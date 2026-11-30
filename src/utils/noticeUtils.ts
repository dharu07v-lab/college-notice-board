import { Notice, NoticeCategory, NoticeFilters, NoticePriority } from '../types/notice';

const PRIORITY_WEIGHT: Record<NoticePriority, number> = {
  urgent: 4,
  high: 3,
  normal: 2,
  low: 1,
};

export const PRIORITY_META: Record<
  NoticePriority,
  { label: string; badgeClass: string; dotClass: string }
> = {
  urgent: {
    label: 'Urgent',
    badgeClass: 'badge-priority-urgent',
    dotClass: 'dot-urgent',
  },
  high: {
    label: 'High Priority',
    badgeClass: 'badge-priority-high',
    dotClass: 'dot-high',
  },
  normal: {
    label: 'Normal',
    badgeClass: 'badge-priority-normal',
    dotClass: 'dot-normal',
  },
  low: {
    label: 'Low',
    badgeClass: 'badge-priority-low',
    dotClass: 'dot-low',
  },
};

export const CATEGORY_META: Record<NoticeCategory, { shortLabel: string; badgeClass: string }> = {
  Academics: { shortLabel: 'Academics', badgeClass: 'badge-cat-academics' },
  Examinations: { shortLabel: 'Exams', badgeClass: 'badge-cat-exams' },
  Events: { shortLabel: 'Events', badgeClass: 'badge-cat-events' },
  Scholarships: { shortLabel: 'Scholarships', badgeClass: 'badge-cat-scholarships' },
  Placements: { shortLabel: 'Placements', badgeClass: 'badge-cat-placements' },
  'Hostel & Campus': { shortLabel: 'Hostel & Campus', badgeClass: 'badge-cat-hostel' },
  Sports: { shortLabel: 'Sports', badgeClass: 'badge-cat-sports' },
};

export function filterAndSortNotices(
  notices: Notice[],
  filters: NoticeFilters,
  savedNoticeIds: string[],
): Notice[] {
  const query = filters.searchQuery.trim().toLowerCase();

  const filtered = notices.filter((notice) => {
    if (filters.category !== 'All' && notice.category !== filters.category) {
      return false;
    }
    if (filters.priority !== 'All' && notice.priority !== filters.priority) {
      return false;
    }
    if (filters.savedOnly && !savedNoticeIds.includes(notice.id)) {
      return false;
    }
    if (filters.pinnedOnly && !notice.isPinned) {
      return false;
    }
    if (query) {
      const searchable = [
        notice.title,
        notice.description,
        notice.category,
        notice.authorName,
        notice.authorDepartment,
        notice.targetAudience,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    // Pinned notices always stay at the top
    if (a.isPinned !== b.isPinned) {
      return a.isPinned ? -1 : 1;
    }

    if (filters.sortBy === 'priority') {
      const diff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      if (diff !== 0) return diff;
      return b.publishedDate.localeCompare(a.publishedDate);
    }

    if (filters.sortBy === 'oldest') {
      return a.publishedDate.localeCompare(b.publishedDate);
    }

    // Default: newest first
    const dateDiff = b.publishedDate.localeCompare(a.publishedDate);
    if (dateDiff !== 0) return dateDiff;
    return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
  });
}

export function createDefaultFilters(): NoticeFilters {
  return {
    searchQuery: '',
    category: 'All',
    priority: 'All',
    sortBy: 'newest',
    savedOnly: false,
    pinnedOnly: false,
  };
}
