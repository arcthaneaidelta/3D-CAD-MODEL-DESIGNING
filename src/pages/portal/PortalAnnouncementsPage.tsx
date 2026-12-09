import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCheck } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Button } from '../../components/common/Button';
import { useDemo } from '../../context/DemoContext';

export const PortalAnnouncementsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useDemo();
  const [unreadOnly, setUnreadOnly] = useState(false);

  const list = unreadOnly ? notifications.filter((n) => !n.read) : notifications;

  return (
    <PortalLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="editorial-label-bronze">NOTIFICATION CENTER</p>
            <h1 className="font-serif text-4xl text-charcoal mt-1">Member Announcements</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setUnreadOnly((u) => !u)}
              className={`px-3.5 py-2 text-xs uppercase tracking-[0.14em] border ${
                unreadOnly
                  ? 'bg-olive text-porcelain border-olive'
                  : 'bg-gallery text-charcoal border-limestone'
              }`}
            >
              {unreadOnly ? 'Showing Unread' : 'Filter Unread'}
            </button>
            <Button variant="secondary" size="sm" onClick={markAllNotificationsRead}>
              <CheckCheck className="w-4 h-4" />
              <span>Mark All Read</span>
            </Button>
          </div>
        </div>

        <div className="bg-gallery border border-limestone divide-y divide-limestone">
          {list.length === 0 ? (
            <p className="p-10 text-center text-sm text-stone">No announcements to display.</p>
          ) : (
            list.map((n) => (
              <div
                key={n.id}
                className={`p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  !n.read ? 'bg-porcelain/70' : ''
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    {!n.read && <span className="w-2 h-2 rounded-full bg-bronze" />}
                    <span className="editorial-label-bronze">{n.category}</span>
                    <span className="text-xs text-stone">· {n.createdAt}</span>
                  </div>
                  <h2 className="font-serif text-2xl text-charcoal">{n.title}</h2>
                  <p className="text-sm text-stone">{n.message}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {!n.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className="text-xs text-stone hover:text-charcoal underline"
                    >
                      Mark read
                    </button>
                  )}
                  <Link
                    to={n.link}
                    onClick={() => markNotificationRead(n.id)}
                    className="px-4 py-2 border border-limestone text-xs uppercase tracking-[0.14em] hover:border-charcoal"
                  >
                    Open →
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </PortalLayout>
  );
};
