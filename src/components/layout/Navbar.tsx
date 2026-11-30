import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RoleBadge } from '../common/Badge';
import { Button } from '../common/Button';
import {
  BellIcon,
  EyeIcon,
  GraduationCapIcon,
  LogoutIcon,
  MenuIcon,
  ShieldIcon,
  CloseIcon,
} from '../common/Icons';

interface NavbarProps {
  adminPreviewStudent: boolean;
  onToggleAdminPreview: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  adminPreviewStudent,
  onToggleAdminPreview,
}) => {
  const { currentUser, notices, readNoticeIds, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!currentUser) return null;

  const unreadCount = notices.filter((n) => !readNoticeIds.includes(n.id)).length;

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="navbar-brand">
          <div className="brand-logo" aria-hidden="true">
            <GraduationCapIcon size={22} />
          </div>
          <div>
            <span className="brand-name">CampusPulse</span>
            <span className="brand-tagline">Digital College Notice Board</span>
          </div>
        </div>

        <div className="navbar-desktop-actions">
          {currentUser.role === 'admin' && (
            <Button
              variant={adminPreviewStudent ? 'primary' : 'outline'}
              size="sm"
              onClick={onToggleAdminPreview}
            >
              {adminPreviewStudent ? <ShieldIcon size={15} /> : <EyeIcon size={15} />}
              {adminPreviewStudent ? 'Back to Admin Console' : 'Preview Student Board'}
            </Button>
          )}

          <div className="unread-pill" title={`${unreadCount} unread notices in session`}>
            <BellIcon size={15} />
            <span>{unreadCount} Unread</span>
          </div>

          <div className="user-chip">
            <div className="user-avatar" aria-hidden="true">
              {currentUser.fullName.charAt(0).toUpperCase()}
            </div>
            <div className="user-chip-meta">
              <div className="user-chip-top">
                <span className="user-chip-name">{currentUser.fullName}</span>
                <RoleBadge role={currentUser.role} />
              </div>
              <span className="user-chip-sub">
                {currentUser.identifier} • {currentUser.department}
              </span>
            </div>
          </div>

          <Button variant="ghost" size="sm" onClick={logout}>
            <LogoutIcon size={16} />
            Logout
          </Button>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer container">
          <div className="mobile-user-summary">
            <div className="user-avatar" aria-hidden="true">
              {currentUser.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="user-chip-top">
                <span className="user-chip-name">{currentUser.fullName}</span>
                <RoleBadge role={currentUser.role} />
              </div>
              <p className="user-chip-sub">
                {currentUser.identifier} • {currentUser.semesterOrTitle}
              </p>
            </div>
          </div>

          <div className="mobile-drawer-actions">
            <div className="unread-pill">
              <BellIcon size={15} />
              <span>{unreadCount} Unread Notices</span>
            </div>

            {currentUser.role === 'admin' && (
              <Button
                variant={adminPreviewStudent ? 'primary' : 'outline'}
                size="sm"
                fullWidth
                onClick={() => {
                  onToggleAdminPreview();
                  setMobileMenuOpen(false);
                }}
              >
                {adminPreviewStudent ? <ShieldIcon size={15} /> : <EyeIcon size={15} />}
                {adminPreviewStudent ? 'Back to Admin Console' : 'Preview Student Board'}
              </Button>
            )}

            <Button
              variant="danger"
              size="sm"
              fullWidth
              onClick={() => {
                setMobileMenuOpen(false);
                logout();
              }}
            >
              <LogoutIcon size={16} />
              Sign Out
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
