import React from 'react';
import { Notice } from '../../types/notice';
import { formatDisplayDate } from '../../utils/dateUtils';
import { CategoryBadge, PriorityBadge } from '../common/Badge';
import {
  BookmarkIcon,
  CalendarIcon,
  CopyIcon,
  EditIcon,
  PinIcon,
  TrashIcon,
} from '../common/Icons';

interface NoticeCardProps {
  notice: Notice;
  isSaved?: boolean;
  isRead?: boolean;
  adminMode?: boolean;
  onSelect: (notice: Notice) => void;
  onToggleSave?: (id: string) => void;
  onEdit?: (notice: Notice) => void;
  onDelete?: (notice: Notice) => void;
  onTogglePin?: (id: string) => void;
  onDuplicate?: (id: string) => void;
}

export const NoticeCard: React.FC<NoticeCardProps> = ({
  notice,
  isSaved = false,
  isRead = false,
  adminMode = false,
  onSelect,
  onToggleSave,
  onEdit,
  onDelete,
  onTogglePin,
  onDuplicate,
}) => {
  const cardClasses = [
    'notice-card',
    notice.priority === 'urgent' ? 'notice-card-urgent' : '',
    notice.isPinned ? 'notice-card-pinned' : '',
    !adminMode && !isRead ? 'notice-card-unread' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={cardClasses}>
      <div className="notice-card-top">
        <div className="notice-badges">
          <CategoryBadge category={notice.category} />
          <PriorityBadge priority={notice.priority} />
          {notice.isPinned && (
            <span className="badge badge-pinned">
              <PinIcon size={12} filled />
              Pinned
            </span>
          )}
        </div>

        {!adminMode && onToggleSave && (
          <button
            type="button"
            className={`icon-action-btn ${isSaved ? 'saved' : ''}`}
            onClick={() => onToggleSave(notice.id)}
            aria-label={isSaved ? 'Remove bookmark' : 'Bookmark notice'}
            title={isSaved ? 'Saved' : 'Save notice'}
          >
            <BookmarkIcon size={17} filled={isSaved} />
          </button>
        )}
      </div>

      <button
        type="button"
        className="notice-card-body-btn"
        onClick={() => onSelect(notice)}
      >
        <div className="notice-title-row">
          {!adminMode && !isRead && <span className="unread-dot" title="Unread notice" />}
          <h3 className="notice-card-title">{notice.title}</h3>
        </div>
        <p className="notice-card-desc">{notice.description}</p>
      </button>

      <div className="notice-card-meta">
        <div className="meta-line">
          <CalendarIcon size={14} />
          <span>Posted {formatDisplayDate(notice.publishedDate)}</span>
        </div>
        {notice.eventDate && (
          <div className="meta-line meta-deadline">
            <span>Target Date: {formatDisplayDate(notice.eventDate)}</span>
          </div>
        )}
      </div>

      <div className="notice-card-footer">
        <div className="notice-author">
          <strong>{notice.authorName}</strong>
          <span>{notice.targetAudience}</span>
        </div>

        {adminMode ? (
          <div className="admin-card-actions">
            {onTogglePin && (
              <button
                type="button"
                className={`icon-action-btn ${notice.isPinned ? 'active-pin' : ''}`}
                onClick={() => onTogglePin(notice.id)}
                title={notice.isPinned ? 'Unpin notice' : 'Pin notice'}
                aria-label={notice.isPinned ? 'Unpin notice' : 'Pin notice'}
              >
                <PinIcon size={15} filled={notice.isPinned} />
              </button>
            )}
            {onDuplicate && (
              <button
                type="button"
                className="icon-action-btn"
                onClick={() => onDuplicate(notice.id)}
                title="Duplicate notice"
                aria-label="Duplicate notice"
              >
                <CopyIcon size={15} />
              </button>
            )}
            {onEdit && (
              <button
                type="button"
                className="icon-action-btn"
                onClick={() => onEdit(notice)}
                title="Edit notice"
                aria-label="Edit notice"
              >
                <EditIcon size={15} />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                className="icon-action-btn danger"
                onClick={() => onDelete(notice)}
                title="Delete notice"
                aria-label="Delete notice"
              >
                <TrashIcon size={15} />
              </button>
            )}
          </div>
        ) : (
          <button
            type="button"
            className="read-more-btn"
            onClick={() => onSelect(notice)}
          >
            Read details →
          </button>
        )}
      </div>
    </article>
  );
};
