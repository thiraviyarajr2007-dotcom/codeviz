import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { StudentSidebarLayout } from '../components/StudentSidebarLayout';
import { useAppState } from '../state/AppContext';

export const NotificationsPage: React.FC = () => {
  const { state, markNotificationRead, markAllNotificationsRead } = useAppState();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const items = state.notifications.filter((n) => (filter === 'unread' ? !n.read : true));
  const unreadCount = state.notifications.filter((n) => !n.read).length;

  return (
    <StudentSidebarLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-slide-in">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display-lg-mobile sm:font-display-lg text-display-lg-mobile sm:text-display-lg text-on-surface">
              Notifications
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Updates on your lessons, quizzes, and demo internship applications.
            </p>
          </div>
          <button
            type="button"
            onClick={markAllNotificationsRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-xs font-semibold text-on-surface disabled:opacity-40 hover:bg-surface-container-low"
          >
            Mark all as read ({unreadCount})
          </button>
        </header>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold ${
              filter === 'all' ? 'bg-primary-container text-on-primary' : 'bg-surface-container-low text-on-surface-variant'
            }`}
          >
            All ({state.notifications.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold ${
              filter === 'unread' ? 'bg-primary-container text-on-primary' : 'bg-surface-container-low text-on-surface-variant'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl divide-y divide-outline-variant/60 depth-card overflow-hidden">
          {items.length === 0 ? (
            <div className="p-10 text-center text-sm text-on-surface-variant">
              No unread notifications.
            </div>
          ) : (
            items.map((n) => (
              <div
                key={n.id}
                className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  !n.read ? 'bg-primary-fixed/20 border-l-4 border-primary-container' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface-container-low border border-outline-variant text-primary-ink flex items-center justify-center shrink-0 mt-0.5">
                    <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
                      {n.category.toLowerCase().includes('quiz')
                        ? 'quiz'
                        : n.category.toLowerCase().includes('intern')
                        ? 'work'
                        : 'notifications'}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {!n.read && <span className="w-2 h-2 rounded-full bg-primary-container shrink-0" />}
                      <span className="text-xs font-semibold uppercase text-primary-ink">{n.category}</span>
                      <span className="text-xs text-outline">• {n.time}</span>
                    </div>
                    <h2 className="text-sm font-semibold text-on-surface">{n.title}</h2>
                    <p className="text-sm text-on-surface-variant">{n.message}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {n.link && (
                    <Link
                      to={n.link}
                      onClick={() => markNotificationRead(n.id)}
                      className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed-variant text-xs font-semibold hover:bg-primary-fixed-dim/60"
                    >
                      Open
                    </Link>
                  )}
                  {!n.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className="inline-flex items-center justify-center min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg border border-outline-variant text-xs font-medium text-on-surface-variant hover:bg-surface-container-low"
                    >
                      Mark read
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </StudentSidebarLayout>
  );
};
