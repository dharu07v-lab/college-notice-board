import React, { createContext, useCallback, useContext, useState } from 'react';
import {
  DemoAccountRecord,
  Notice,
  NoticeFormData,
  ToastMessage,
  User,
  UserRole,
} from '../types/notice';
import { INITIAL_DEMO_ACCOUNTS, INITIAL_SAMPLE_NOTICES } from '../data/sampleData';
import { getTodayIsoDate } from '../utils/dateUtils';

interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  department: string;
  identifier: string;
  semesterOrTitle: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AppContextValue {
  currentUser: User | null;
  notices: Notice[];
  savedNoticeIds: string[];
  readNoticeIds: string[];
  toasts: ToastMessage[];
  login: (email: string, password: string) => AuthResult;
  quickDemoLogin: (role: UserRole) => void;
  register: (payload: RegisterPayload) => AuthResult;
  logout: () => void;
  createNotice: (data: NoticeFormData) => Notice;
  updateNotice: (id: string, data: NoticeFormData) => void;
  deleteNotice: (id: string) => void;
  togglePinNotice: (id: string) => void;
  duplicateNotice: (id: string) => void;
  resetSampleNotices: () => void;
  toggleSaveNotice: (id: string) => void;
  markNoticeAsRead: (id: string) => void;
  toggleReadStatus: (id: string) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // All data is temporary frontend demonstration state (no backend/cloud storage).
  const [accounts, setAccounts] = useState<DemoAccountRecord[]>(INITIAL_DEMO_ACCOUNTS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notices, setNotices] = useState<Notice[]>(INITIAL_SAMPLE_NOTICES);
  const [savedNoticeIds, setSavedNoticeIds] = useState<string[]>(['notice-101']);
  const [readNoticeIds, setReadNoticeIds] = useState<string[]>(['notice-104', 'notice-108']);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast],
  );

  const toPublicUser = (record: DemoAccountRecord): User => ({
    id: record.id,
    fullName: record.fullName,
    email: record.email,
    role: record.role,
    department: record.department,
    identifier: record.identifier,
    semesterOrTitle: record.semesterOrTitle,
  });

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const normalized = email.trim().toLowerCase();
      const match = accounts.find((acc) => acc.email.toLowerCase() === normalized);

      if (!match || match.password !== password) {
        return {
          ok: false,
          error:
            'Invalid demo credentials. Try student@college.edu or admin@college.edu (password: password123), or register a new demo account.',
        };
      }

      const publicUser = toPublicUser(match);
      setCurrentUser(publicUser);
      addToast({
        type: 'success',
        title: `Signed in as ${publicUser.fullName}`,
        description: `Demo ${publicUser.role === 'admin' ? 'Administrator' : 'Student'} session started.`,
      });
      return { ok: true };
    },
    [accounts, addToast],
  );

  const quickDemoLogin = useCallback(
    (role: UserRole) => {
      const account = accounts.find((acc) => acc.role === role);
      if (!account) return;
      const publicUser = toPublicUser(account);
      setCurrentUser(publicUser);
      addToast({
        type: 'info',
        title: `Entered ${role === 'admin' ? 'Admin' : 'Student'} Demo View`,
        description: `Signed in with sample ${role} profile (${publicUser.email}).`,
      });
    },
    [accounts, addToast],
  );

  const register = useCallback(
    (payload: RegisterPayload): AuthResult => {
      const normalizedEmail = payload.email.trim().toLowerCase();
      const exists = accounts.some((acc) => acc.email.toLowerCase() === normalizedEmail);
      if (exists) {
        return {
          ok: false,
          error: 'An account with this email already exists in the current demo session.',
        };
      }

      const newRecord: DemoAccountRecord = {
        id: `demo-user-${Date.now()}`,
        fullName: payload.fullName.trim(),
        email: normalizedEmail,
        password: payload.password,
        role: payload.role,
        department: payload.department,
        identifier: payload.identifier.trim().toUpperCase(),
        semesterOrTitle: payload.semesterOrTitle.trim(),
      };

      setAccounts((prev) => [...prev, newRecord]);
      setCurrentUser(toPublicUser(newRecord));
      addToast({
        type: 'success',
        title: 'Demo account created',
        description: 'Registered locally in browser memory for this demonstration.',
      });
      return { ok: true };
    },
    [accounts, addToast],
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    addToast({
      type: 'info',
      title: 'Signed out',
      description: 'You have returned to the portal login screen.',
    });
  }, [addToast]);

  const createNotice = useCallback(
    (data: NoticeFormData): Notice => {
      const newNotice: Notice = {
        id: `notice-${Date.now()}`,
        title: data.title.trim(),
        description: data.description.trim(),
        category: data.category,
        priority: data.priority,
        publishedDate: getTodayIsoDate(),
        eventDate: data.eventDate || undefined,
        authorName: currentUser?.fullName ?? 'Campus Administrator',
        authorDepartment: data.authorDepartment || currentUser?.department || 'Administration',
        targetAudience: data.targetAudience,
        isPinned: data.isPinned,
      };

      setNotices((prev) => [newNotice, ...prev]);
      addToast({
        type: 'success',
        title: 'Notice published',
        description: `"${newNotice.title}" is now visible on the board (session memory).`,
      });
      return newNotice;
    },
    [currentUser, addToast],
  );

  const updateNotice = useCallback(
    (id: string, data: NoticeFormData) => {
      setNotices((prev) =>
        prev.map((notice) =>
          notice.id === id
            ? {
                ...notice,
                title: data.title.trim(),
                description: data.description.trim(),
                category: data.category,
                priority: data.priority,
                eventDate: data.eventDate || undefined,
                targetAudience: data.targetAudience,
                authorDepartment: data.authorDepartment || notice.authorDepartment,
                isPinned: data.isPinned,
                updatedAt: getTodayIsoDate(),
              }
            : notice,
        ),
      );
      addToast({
        type: 'success',
        title: 'Notice updated',
        description: 'Changes have been applied to the notice board.',
      });
    },
    [addToast],
  );

  const deleteNotice = useCallback(
    (id: string) => {
      setNotices((prev) => prev.filter((item) => item.id !== id));
      setSavedNoticeIds((prev) => prev.filter((savedId) => savedId !== id));
      setReadNoticeIds((prev) => prev.filter((readId) => readId !== id));
      addToast({
        type: 'warning',
        title: 'Notice deleted',
        description: 'The notice has been removed from the board.',
      });
    },
    [addToast],
  );

  const togglePinNotice = useCallback(
    (id: string) => {
      setNotices((prev) =>
        prev.map((notice) => {
          if (notice.id !== id) return notice;
          const nextPinned = !notice.isPinned;
          addToast({
            type: 'info',
            title: nextPinned ? 'Notice pinned to top' : 'Notice unpinned',
          });
          return { ...notice, isPinned: nextPinned };
        }),
      );
    },
    [addToast],
  );

  const duplicateNotice = useCallback(
    (id: string) => {
      const target = notices.find((item) => item.id === id);
      if (!target) return;
      const copy: Notice = {
        ...target,
        id: `notice-${Date.now()}`,
        title: `${target.title} (Copy)`,
        publishedDate: getTodayIsoDate(),
        isPinned: false,
      };
      setNotices((prev) => [copy, ...prev]);
      addToast({
        type: 'success',
        title: 'Notice duplicated',
        description: 'A draft copy was added to the board.',
      });
    },
    [notices, addToast],
  );

  const resetSampleNotices = useCallback(() => {
    setNotices(INITIAL_SAMPLE_NOTICES);
    setSavedNoticeIds(['notice-101']);
    setReadNoticeIds(['notice-104', 'notice-108']);
    addToast({
      type: 'info',
      title: 'Sample data restored',
      description: 'Initial demonstration notices have been reset.',
    });
  }, [addToast]);

  const toggleSaveNotice = useCallback((id: string) => {
    setSavedNoticeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const markNoticeAsRead = useCallback((id: string) => {
    setReadNoticeIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const toggleReadStatus = useCallback((id: string) => {
    setReadNoticeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        notices,
        savedNoticeIds,
        readNoticeIds,
        toasts,
        login,
        quickDemoLogin,
        register,
        logout,
        createNotice,
        updateNotice,
        deleteNotice,
        togglePinNotice,
        duplicateNotice,
        resetSampleNotices,
        toggleSaveNotice,
        markNoticeAsRead,
        toggleReadStatus,
        addToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return ctx;
}
