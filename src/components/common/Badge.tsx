import React from 'react';
import { NoticeCategory, NoticePriority, UserRole } from '../../types/notice';
import { CATEGORY_META, PRIORITY_META } from '../../utils/noticeUtils';

export const CategoryBadge: React.FC<{ category: NoticeCategory }> = ({ category }) => {
  const meta = CATEGORY_META[category];
  return <span className={`badge ${meta.badgeClass}`}>{category}</span>;
};

export const PriorityBadge: React.FC<{ priority: NoticePriority }> = ({ priority }) => {
  const meta = PRIORITY_META[priority];
  return (
    <span className={`badge badge-priority ${meta.badgeClass}`}>
      <span className={`priority-dot ${meta.dotClass}`} aria-hidden="true" />
      {meta.label}
    </span>
  );
};

export const RoleBadge: React.FC<{ role: UserRole }> = ({ role }) => (
  <span className={`badge ${role === 'admin' ? 'badge-role-admin' : 'badge-role-student'}`}>
    {role === 'admin' ? 'Administrator' : 'Student'}
  </span>
);
