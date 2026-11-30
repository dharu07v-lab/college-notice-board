import React from 'react';
import { Notice } from '../../types/notice';
import { formatDisplayDate } from '../../utils/dateUtils';
import { CategoryBadge, PriorityBadge } from '../common/Badge';
import { Button } from '../common/Button';
import { BookmarkIcon, CalendarIcon, EditIcon, PinIcon } from '../common/Icons';
import { Modal } from '../common/Modal';

interface NoticeDetailModalProps {
  notice: Notice | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved?: boolean;
  isRead?: boolean;
  canManage?: boolean;
  onToggleSave?: (id: string) => void;
  onToggleRead?: (id: string) => void;
  onEdit?: (notice: Notice) => void;
}

export const NoticeDetailModal: React.FC<NoticeDetailModalProps> = ({
  notice,
  isOpen,
  onClose,
  isSaved = false,
  isRead = false,
  canManage = false,
  onToggleSave,
  onToggleRead,
  onEdit,
}) => {
  if (!notice) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={notice.title}
      subtitle={`${notice.authorDepartment} • Posted by ${notice.authorName}`}
      size="lg"
    >
      <div className="detail-modal-content">
        <div className="detail-badges-row">
          <CategoryBadge category={notice.category} />
          <PriorityBadge priority={notice.priority} />
          {notice.isPinned && (
            <span className="badge badge-pinned">
              <PinIcon size={12} filled />
              Pinned Circular
            </span>
          )}
        </div>

        <div className="detail-meta-grid">
          <div className="detail-meta-item">
            <span className="detail-meta-label">Published Date</span>
            <strong>
              <CalendarIcon size={14} /> {formatDisplayDate(notice.publishedDate)}
            </strong>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">Event / Deadline Date</span>
            <strong>{notice.eventDate ? formatDisplayDate(notice.eventDate) : 'Not specified'}</strong>
          </div>
          <div className="detail-meta-item">
            <span className="detail-meta-label">Target Audience</span>
            <strong>{notice.targetAudience}</strong>
          </div>
          {notice.updatedAt && (
            <div className="detail-meta-item">
              <span className="detail-meta-label">Last Updated</span>
              <strong>{formatDisplayDate(notice.updatedAt)}</strong>
            </div>
          )}
        </div>

        <div className="detail-description-box">
          <h3>Notice Details</h3>
          <p>{notice.description}</p>
        </div>

        <div className="detail-actions-footer">
          <div className="detail-actions-left">
            {onToggleSave && (
              <Button
                variant={isSaved ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => onToggleSave(notice.id)}
              >
                <BookmarkIcon size={15} filled={isSaved} />
                {isSaved ? 'Saved' : 'Save Notice'}
              </Button>
            )}
            {onToggleRead && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleRead(notice.id)}
              >
                {isRead ? 'Mark as Unread' : 'Mark as Read'}
              </Button>
            )}
          </div>

          <div className="detail-actions-right">
            {canManage && onEdit && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  onClose();
                  onEdit(notice);
                }}
              >
                <EditIcon size={15} />
                Edit Notice
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
