import React, { useEffect, useState } from 'react';
import {
  AUDIENCE_OPTIONS,
  DEPARTMENTS,
  NOTICE_CATEGORIES,
  NOTICE_PRIORITIES,
} from '../../data/sampleData';
import { Notice, NoticeCategory, NoticeFormData, NoticePriority } from '../../types/notice';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface NoticeFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: NoticeFormData) => void;
  editingNotice: Notice | null;
  defaultDepartment?: string;
}

const emptyForm = (defaultDepartment: string): NoticeFormData => ({
  title: '',
  description: '',
  category: 'Academics',
  priority: 'normal',
  eventDate: '',
  targetAudience: AUDIENCE_OPTIONS[0],
  authorDepartment: defaultDepartment || DEPARTMENTS[0],
  isPinned: false,
});

export const NoticeFormModal: React.FC<NoticeFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editingNotice,
  defaultDepartment = DEPARTMENTS[6],
}) => {
  const [form, setForm] = useState<NoticeFormData>(() => emptyForm(defaultDepartment));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (editingNotice) {
      setForm({
        title: editingNotice.title,
        description: editingNotice.description,
        category: editingNotice.category,
        priority: editingNotice.priority,
        eventDate: editingNotice.eventDate ?? '',
        targetAudience: editingNotice.targetAudience,
        authorDepartment: editingNotice.authorDepartment,
        isPinned: editingNotice.isPinned,
      });
    } else {
      setForm(emptyForm(defaultDepartment));
    }
  }, [isOpen, editingNotice, defaultDepartment]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (form.title.trim().length < 5) {
      setError('Please enter a notice title of at least 5 characters.');
      return;
    }

    if (form.description.trim().length < 15) {
      setError('Please provide a clear description (at least 15 characters).');
      return;
    }

    onSubmit(form);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingNotice ? 'Edit Notice' : 'Publish New Notice'}
      subtitle={
        editingNotice
          ? 'Update the notice details below. Changes apply to current session state.'
          : 'Create an official notice for the campus board (stored in session memory).'
      }
      size="lg"
    >
      <form onSubmit={handleSubmit} className="stack-form" noValidate>
        {error && (
          <div className="form-alert form-alert-error" role="alert">
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="notice-title">Notice Title *</label>
          <input
            id="notice-title"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g., Mid-Semester Practical Examination Schedule"
            maxLength={140}
            required
          />
        </div>

        <div className="form-row-3">
          <div className="form-group">
            <label htmlFor="notice-category">Category *</label>
            <select
              id="notice-category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as NoticeCategory })
              }
            >
              {NOTICE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notice-priority">Priority Level *</label>
            <select
              id="notice-priority"
              value={form.priority}
              onChange={(e) =>
                setForm({ ...form, priority: e.target.value as NoticePriority })
              }
            >
              {NOTICE_PRIORITIES.map((priority) => (
                <option key={priority.value} value={priority.value}>
                  {priority.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notice-event-date">Event / Deadline Date</label>
            <input
              id="notice-event-date"
              type="date"
              value={form.eventDate}
              onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
            />
          </div>
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="notice-audience">Target Audience</label>
            <select
              id="notice-audience"
              value={form.targetAudience}
              onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
            >
              {AUDIENCE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notice-department">Issuing Department</label>
            <input
              id="notice-department"
              type="text"
              value={form.authorDepartment}
              onChange={(e) => setForm({ ...form, authorDepartment: e.target.value })}
              placeholder="e.g., Office of the Dean"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notice-description">Description / Circular Body *</label>
          <textarea
            id="notice-description"
            rows={5}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Write complete instructions, venue details, eligibility, or deadlines..."
            required
          />
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={form.isPinned}
            onChange={(e) => setForm({ ...form, isPinned: e.target.checked })}
          />
          <span>Pin this notice to the top of the notice board</span>
        </label>

        <div className="modal-form-actions">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {editingNotice ? 'Save Changes' : 'Publish Notice'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
