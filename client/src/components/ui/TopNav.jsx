import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, SunMedium, X, Shield, Bell } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useUiStore } from '../../store/uiStore';
import { useNotificationsStore } from '../../store/notificationsStore';
import { mainNavigation } from './Sidebar';

const notificationColors = {
    info: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    warning: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    error: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    success: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
};

export function TopNav() {
    const darkMode = useUiStore((state) => state.darkMode);
    const setDarkMode = useUiStore((state) => state.setDarkMode);
    const [notificationOpen, setNotificationOpen] = useState(false);
    const [selectedNotificationId, setSelectedNotificationId] = useState(null);
    const [menuBounds, setMenuBounds] = useState(null);
    const buttonRef = useRef(null);
    const notifications = useNotificationsStore((state) => state.notifications);
    const unreadCount = useNotificationsStore((state) => state.unreadCount);
    const markAsRead = useNotificationsStore((state) => state.markAsRead);
    const markAllAsRead = useNotificationsStore((state) => state.markAllAsRead);
    const removeNotification = useNotificationsStore((state) => state.removeNotification);
    const browserNotificationsEnabled = useNotificationsStore((state) => state.browserNotificationsEnabled);
    const soundEnabled = useNotificationsStore((state) => state.soundEnabled);
    const autoDismissEnabled = useNotificationsStore((state) => state.autoDismissEnabled);
    const toggleBrowserNotifications = useNotificationsStore((state) => state.toggleBrowserNotifications);
    const toggleSound = useNotificationsStore((state) => state.toggleSound);
    const toggleAutoDismiss = useNotificationsStore((state) => state.toggleAutoDismiss);
    const requestNotificationPermission = useNotificationsStore((state) => state.requestNotificationPermission);

    const selectedNotification = notifications.find((notif) => notif.id === selectedNotificationId);

    useEffect(() => {
        if (!notificationOpen) {
            return;
        }
        const updateBounds = () => {
            if (buttonRef.current) {
                setMenuBounds(buttonRef.current.getBoundingClientRect());
            }
        };
        updateBounds();
        window.addEventListener('resize', updateBounds);
        window.addEventListener('scroll', updateBounds);
        return () => {
            window.removeEventListener('resize', updateBounds);
            window.removeEventListener('scroll', updateBounds);
        };
    }, [notificationOpen]);

    return (
    <header className="mb-6 flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-3 shadow-panel backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
          <Shield className="h-5 w-5" />
        </div>
        <div>
          <span className="text-base font-bold text-white tracking-tight">KubeGuardian Console</span>
          <span className="hidden sm:inline-block ml-3 rounded-full bg-slate-800 border border-slate-700/80 px-2.5 py-0.5 text-xs text-slate-400 font-mono">cluster: production</span>
        </div>
      </div>

      <nav className="-mx-1 flex gap-1 overflow-x-auto pb-1 md:hidden">
        {mainNavigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink 
                key={item.path} 
                to={item.path} 
                className={({ isActive }) => `flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium whitespace-nowrap transition ${isActive ? 'bg-slate-700 text-white shadow-lg shadow-slate-900/40' : 'text-slate-400 hover:bg-slate-900 hover:text-white'}`}
              >
                <Icon className="h-4 w-4 shrink-0"/>
                {item.label}
              </NavLink>
            );
        })}
      </nav>

      <div className="flex items-center gap-2.5">
        <div className="relative z-50">
          <button 
            type="button" 
            ref={buttonRef} 
            onClick={() => setNotificationOpen((open) => !open)} 
            className="relative inline-flex items-center justify-center h-9 w-9 rounded-xl border border-slate-700 bg-slate-800/90 text-slate-200 transition hover:border-slate-500 hover:text-white hover:bg-slate-700"
          >
            <Bell className="h-4 w-4 text-amber-400" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notificationOpen && menuBounds && createPortal(
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: -10 }} 
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.95, y: -10 }} 
                transition={{ duration: 0.15 }} 
                style={{
                  position: 'fixed',
                  top: `${menuBounds.bottom + 8}px`,
                  right: `${Math.max(16, window.innerWidth - menuBounds.right)}px`,
                  width: 'min(420px, calc(100vw - 32px))'
                }} 
                className="z-50 rounded-3xl border border-slate-700 bg-slate-950 p-4 shadow-2xl backdrop-blur-2xl"
              >
                <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-xs text-rose-300">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {unreadCount > 0 && (
                      <button onClick={markAllAsRead} className="text-xs text-emerald-400 hover:underline">
                        Mark all read
                      </button>
                    )}
                    <button onClick={() => setNotificationOpen(false)} className="rounded-lg p-1 text-slate-400 hover:text-white">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="max-h-96 space-y-2 overflow-y-auto p-1">
                  {notifications.length === 0 ? (
                    <p className="px-2 py-4 text-center text-sm text-slate-400">No notifications</p>
                  ) : (
                    notifications.map((notif) => (
                      <motion.div 
                        key={notif.id} 
                        layout 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }} 
                        className={`rounded-2xl border p-3 cursor-pointer transition ${notificationColors[notif.type]} ${notif.read ? 'opacity-60' : ''}`} 
                        onClick={() => {
                          if (!notif.read) markAsRead(notif.id);
                          setSelectedNotificationId(notif.id);
                        }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm font-semibold">{notif.title}</p>
                            <p className="mt-1 text-xs opacity-90">{notif.message}</p>
                            <p className="mt-2 text-xs opacity-75">{new Date(notif.timestamp).toLocaleString()}</p>
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              removeNotification(notif.id);
                              if (selectedNotificationId === notif.id) setSelectedNotificationId(null);
                            }} 
                            className="text-slate-400 hover:text-white"
                          >
                            <X className="h-4 w-4"/>
                          </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {selectedNotification && (
                  <div className="mt-3 rounded-2xl border border-slate-700 bg-slate-900/90 p-3 text-slate-200">
                    <p className="text-xs uppercase tracking-[0.2em] text-emerald-400">Notification Detail</p>
                    <h4 className="mt-1 text-sm font-semibold text-white">{selectedNotification.title}</h4>
                    <p className="mt-1.5 text-xs text-slate-300">{selectedNotification.message}</p>
                  </div>
                )}
              </motion.div>, 
              document.body
            )}
          </AnimatePresence>
        </div>

        <button 
          type="button" 
          onClick={() => setDarkMode(!darkMode)} 
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/90 px-3 py-1.5 text-xs text-slate-200 transition hover:border-slate-500 hover:text-white"
        >
          {darkMode ? <SunMedium className="h-3.5 w-3.5 text-amber-400"/> : <Moon className="h-3.5 w-3.5 text-indigo-400"/>}
          <span>{darkMode ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
}
