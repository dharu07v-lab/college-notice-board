import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Notice, NoticeFilters, NoticeFormData } from '../../types/notice';
import { formatDisplayDate } from '../../utils/dateUtils';
import { createDefaultFilters, filterAndSortNotices } from '../../utils/noticeUtils';
import { CategoryBadge, PriorityBadge } from '../common/Badge';
import { Button } from '../common/Button';
import { DemoBanner } from '../common/DemoBanner';
import {
  CopyIcon,
  EditIcon,
  GridIcon,
  ListIcon,
  PinIcon,
  PlusIcon,
  RefreshIcon,
  TrashIcon,
} from '../common/Icons';
import { ConfirmDeleteModal } from '../notices/ConfirmDeleteModal';
import { NoticeCard } from '../notices/NoticeCard';
import { NoticeDetailModal } from '../notices/NoticeDetailModal';
import { NoticeFiltersBar } from '../notices/NoticeFiltersBar';
import { NoticeFormModal } from '../notices/NoticeFormModal';
import { StatItem, StatsOverview } from '../notices/StatsOverview';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    notices,
    savedNoticeIds,
    createNotice,
    updateNotice,
    deleteNotice,
    togglePinNotice,
    duplicateNotice,
    resetSampleNotices,
  } = useApp();

  const [filters, setFilters] = useState<NoticeFilters>(createDefaultFilters);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);
  const [detailNoticeId, setDetailNoticeId] = useState<string | null>(null);
  const [deletingNotice, setDeletingNotice] = useState<Notice | null>(null);

  const filteredNotices = useMemo(
    () => filterAndSortNotices(notices, filters, savedNoticeIds),
    [notices, filters, savedNoticeIds],
  );

  const detailNotice = useMemo(
    () => notices.find((n) => n.id === detailNoticeId) ?? null,
    [notices, detailNoticeId],
  );

  const stats: StatItem[] = useMemo(() => {
    const urgentCount = notices.filter((n) => n.priority === 'urgent').length;
    const pinnedCount = notices.filter((n) => n.isPinned).length;
    const categoriesActive = new Set(notices.map((n) => n.category)).size;
    return [
      {
        label: 'Total Published',
        value: notices.length,
        helper: 'In current session memory',
        accent: 'blue',
      },
      {
        label: 'Urgent Circulars',
        value: urgentCount,
        helper: 'High-visibility alerts',
        accent: 'red',
      },
      {
        label: 'Pinned Notices',
        value: pinnedCount,
        helper: 'Anchored at top of board',
        accent: 'amber',
      },
      {
        label: 'Active Categories',
        value: categoriesActive,
        helper: 'Across 7 campus departments',
        accent: 'teal',
      },
    ];
  }, [notices]);

  const handleOpenCreate = () => {
    setEditingNotice(null);
    setFormModalOpen(true);
  };

  const handleOpenEdit = (notice: Notice) => {
    setEditingNotice(notice);
    setFormModalOpen(true);
  };

  const handleFormSubmit = (data: NoticeFormData) => {
    if (editingNotice) {
      updateNotice(editingNotice.id, data);
    } else {
      createNotice(data);
    }
  };

  return (
    <main className="dashboard-main container">
      <DemoBanner />

      <div className="dashboard-header">
        <div>
          <span className="dashboard-eyebrow">Admin Publishing Console</span>
          <h1>Manage Campus Notices</h1>
          <p className="dashboard-subtitle">
            Signed in as {currentUser?.fullName} • {currentUser?.semesterOrTitle}
          </p>
        </div>

        <div className="admin-header-actions">
          <Button variant="outline" size="md" onClick={resetSampleNotices}>
            <RefreshIcon size={15} />
            Reset Sample Data
          </Button>
          <Button variant="primary" size="md" onClick={handleOpenCreate}>
            <PlusIcon size={16} />
            Create Notice
          </Button>
        </div>
      </div>

      <StatsOverview items={stats} />

      <div className="admin-toolbar-row">
        <div className="admin-toolbar-note">
          Use the controls below to publish, edit, pin, duplicate, or remove campus notices.
        </div>

        <div className="view-toggle-group" role="group" aria-label="Notice layout view">
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            <GridIcon size={15} />
            Cards
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            <ListIcon size={15} />
            Table
          </button>
        </div>
      </div>

      <NoticeFiltersBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(createDefaultFilters())}
        showPinnedToggle
        totalMatching={filteredNotices.length}
        totalNotices={notices.length}
      />

      {filteredNotices.length === 0 ? (
        <div className="empty-state-card">
          <h3>No notices match your filters</h3>
          <p>Reset your search filters or publish a new notice to get started.</p>
          <div className="empty-state-actions">
            <Button variant="outline" onClick={() => setFilters(createDefaultFilters())}>
              Reset Filters
            </Button>
            <Button variant="primary" onClick={handleOpenCreate}>
              <PlusIcon size={16} />
              Create Notice
            </Button>
          </div>
        </div>
      ) : viewMode === 'cards' ? (
        <section className="notices-grid" aria-label="Manageable notice cards">
          {filteredNotices.map((notice) => (
            <NoticeCard
              key={notice.id}
              notice={notice}
              adminMode
              onSelect={(n) => setDetailNoticeId(n.id)}
              onEdit={handleOpenEdit}
              onDelete={setDeletingNotice}
              onTogglePin={togglePinNotice}
              onDuplicate={duplicateNotice}
            />
          ))}
        </section>
      ) : (
        <section className="admin-table-card" aria-label="Notice management table">
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title &amp; Audience</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Published</th>
                  <th>Target Date</th>
                  <th className="th-actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredNotices.map((notice) => (
                  <tr key={notice.id}>
                    <td>
                      <button
                        type="button"
                        className="table-title-btn"
                        onClick={() => setDetailNoticeId(notice.id)}
                      >
                        {notice.isPinned && (
                          <span className="table-pin-tag" title="Pinned">
                            <PinIcon size={13} filled />
                          </span>
                        )}
                        <span>{notice.title}</span>
                      </button>
                      <div className="table-sub-meta">
                        {notice.targetAudience} • {notice.authorName}
                      </div>
                    </td>
                    <td>
                      <CategoryBadge category={notice.category} />
                    </td>
                    <td>
                      <PriorityBadge priority={notice.priority} />
                    </td>
                    <td className="td-nowrap">{formatDisplayDate(notice.publishedDate)}</td>
                    <td className="td-nowrap">
                      {notice.eventDate ? formatDisplayDate(notice.eventDate) : '—'}
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className={`icon-action-btn ${notice.isPinned ? 'active-pin' : ''}`}
                          onClick={() => togglePinNotice(notice.id)}
                          title={notice.isPinned ? 'Unpin' : 'Pin'}
                          aria-label={notice.isPinned ? 'Unpin notice' : 'Pin notice'}
                        >
                          <PinIcon size={15} filled={notice.isPinned} />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn"
                          onClick={() => duplicateNotice(notice.id)}
                          title="Duplicate"
                          aria-label="Duplicate notice"
                        >
                          <CopyIcon size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn"
                          onClick={() => handleOpenEdit(notice)}
                          title="Edit"
                          aria-label="Edit notice"
                        >
                          <EditIcon size={15} />
                        </button>
                        <button
                          type="button"
                          className="icon-action-btn danger"
                          onClick={() => setDeletingNotice(notice)}
                          title="Delete"
                          aria-label="Delete notice"
                        >
                          <TrashIcon size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <NoticeFormModal
        isOpen={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingNotice(null);
        }}
        onSubmit={handleFormSubmit}
        editingNotice={editingNotice}
        defaultDepartment={currentUser?.department}
      />

      <NoticeDetailModal
        notice={detailNotice}
        isOpen={detailNotice !== null}
        onClose={() => setDetailNoticeId(null)}
        canManage
        onEdit={handleOpenEdit}
      />

      <ConfirmDeleteModal
        notice={deletingNotice}
        isOpen={deletingNotice !== null}
        onClose={() => setDeletingNotice(null)}
        onConfirm={deleteNotice}
      />
    </main>
  );
};
