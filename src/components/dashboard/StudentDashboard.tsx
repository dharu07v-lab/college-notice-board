import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Notice, NoticeFilters } from '../../types/notice';
import { formatDisplayDate, isWithinRecentDays } from '../../utils/dateUtils';
import { createDefaultFilters, filterAndSortNotices } from '../../utils/noticeUtils';
import { Button } from '../common/Button';
import { DemoBanner } from '../common/DemoBanner';
import { BellIcon } from '../common/Icons';
import { NoticeCard } from '../notices/NoticeCard';
import { NoticeDetailModal } from '../notices/NoticeDetailModal';
import { NoticeFiltersBar } from '../notices/NoticeFiltersBar';
import { StatItem, StatsOverview } from '../notices/StatsOverview';

interface StudentDashboardProps {
  isAdminPreview?: boolean;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  isAdminPreview = false,
}) => {
  const {
    currentUser,
    notices,
    savedNoticeIds,
    readNoticeIds,
    toggleSaveNotice,
    markNoticeAsRead,
    toggleReadStatus,
  } = useApp();

  const [filters, setFilters] = useState<NoticeFilters>(createDefaultFilters);
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(null);

  const filteredNotices = useMemo(
    () => filterAndSortNotices(notices, filters, savedNoticeIds),
    [notices, filters, savedNoticeIds],
  );

  const urgentNotices = useMemo(
    () => notices.filter((n) => n.priority === 'urgent'),
    [notices],
  );

  const selectedNotice = useMemo(
    () => notices.find((n) => n.id === selectedNoticeId) ?? null,
    [notices, selectedNoticeId],
  );

  const stats: StatItem[] = useMemo(() => {
    const unreadCount = notices.filter((n) => !readNoticeIds.includes(n.id)).length;
    const recentCount = notices.filter((n) => isWithinRecentDays(n.publishedDate, 7)).length;
    return [
      {
        label: 'Active Notices',
        value: notices.length,
        helper: `${recentCount} posted recently`,
        accent: 'blue',
      },
      {
        label: 'Urgent Alerts',
        value: urgentNotices.length,
        helper: 'Requires immediate attention',
        accent: 'red',
      },
      {
        label: 'Unread',
        value: unreadCount,
        helper: 'Click a card to mark read',
        accent: 'amber',
      },
      {
        label: 'Saved Bookmarks',
        value: savedNoticeIds.length,
        helper: 'Quick access anytime',
        accent: 'teal',
      },
    ];
  }, [notices, readNoticeIds, urgentNotices.length, savedNoticeIds.length]);

  const handleSelectNotice = (notice: Notice) => {
    setSelectedNoticeId(notice.id);
    markNoticeAsRead(notice.id);
  };

  return (
    <main className="dashboard-main container">
      <DemoBanner />

      <div className="dashboard-header">
        <div>
          <span className="dashboard-eyebrow">
            {isAdminPreview ? 'Administrator Preview — Student View' : 'Student Notice Portal'}
          </span>
          <h1>
            Welcome back, {currentUser?.fullName ?? 'Student'}
          </h1>
          <p className="dashboard-subtitle">
            {currentUser?.department} • {currentUser?.semesterOrTitle}
          </p>
        </div>

        {urgentNotices.length > 0 && (
          <button
            type="button"
            className="urgent-highlight-pill"
            onClick={() =>
              setFilters((prev) => ({
                ...prev,
                priority: prev.priority === 'urgent' ? 'All' : 'urgent',
              }))
            }
          >
            <BellIcon size={16} />
            <span>
              {filters.priority === 'urgent'
                ? 'Showing Urgent Only (Click to show all)'
                : `${urgentNotices.length} Urgent Notice${urgentNotices.length > 1 ? 's' : ''} — Filter`}
            </span>
          </button>
        )}
      </div>

      <StatsOverview items={stats} />

      {urgentNotices.length > 0 && filters.priority !== 'urgent' && (
        <section className="urgent-strip" aria-label="Urgent notice spotlight">
          <div className="urgent-strip-label">URGENT</div>
          <div className="urgent-strip-items">
            {urgentNotices.slice(0, 2).map((item) => (
              <button
                key={item.id}
                type="button"
                className="urgent-strip-link"
                onClick={() => handleSelectNotice(item)}
              >
                <strong>{item.title}</strong>
                <span>
                  {item.eventDate
                    ? `Target: ${formatDisplayDate(item.eventDate)}`
                    : `Posted ${formatDisplayDate(item.publishedDate)}`}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <NoticeFiltersBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(createDefaultFilters())}
        showSavedToggle
        totalMatching={filteredNotices.length}
        totalNotices={notices.length}
      />

      {filteredNotices.length === 0 ? (
        <div className="empty-state-card">
          <h3>No matching notices found</h3>
          <p>
            Try adjusting your search keywords, category selection, or priority filter.
          </p>
          <Button variant="primary" onClick={() => setFilters(createDefaultFilters())}>
            Clear All Filters
          </Button>
        </div>
      ) : (
        <section className="notices-grid" aria-label="College notices">
          {filteredNotices.map((notice) => (
            <NoticeCard
              key={notice.id}
              notice={notice}
              isSaved={savedNoticeIds.includes(notice.id)}
              isRead={readNoticeIds.includes(notice.id)}
              onSelect={handleSelectNotice}
              onToggleSave={toggleSaveNotice}
            />
          ))}
        </section>
      )}

      <NoticeDetailModal
        notice={selectedNotice}
        isOpen={selectedNotice !== null}
        onClose={() => setSelectedNoticeId(null)}
        isSaved={selectedNotice ? savedNoticeIds.includes(selectedNotice.id) : false}
        isRead={selectedNotice ? readNoticeIds.includes(selectedNotice.id) : false}
        onToggleSave={toggleSaveNotice}
        onToggleRead={toggleReadStatus}
      />
    </main>
  );
};
