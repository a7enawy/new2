import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Bell, CheckCheck } from 'lucide-react';

const NotificationBell = ({ notifications: initialNotifications, allNotificationsLink }) => {
    const { t } = useI18n();
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState(initialNotifications);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-white hover:bg-white/10">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                            {unreadCount}
                        </span>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 bg-card/95 backdrop-blur-sm border-border/30 text-white">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="font-medium">{t('notifications')}</h4>
                    {unreadCount > 0 && (
                         <Button variant="ghost" size="sm" onClick={() => setNotifications(notifications.map(n => ({...n, read: true})))}>
                            <CheckCheck className="mr-2 h-4 w-4" />
                            {t('markAllAsRead')}
                        </Button>
                    )}
                </div>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                    {notifications.length > 0 ? (
                        notifications.slice(0, 5).map(notification => (
                            <div key={notification.id} className={`p-2 rounded-lg transition-colors ${!notification.read ? 'bg-primary/10' : ''}`}>
                                <p className="text-sm">{notification.text}</p>
                                <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                                {!notification.read && (
                                    <Button variant="link" size="sm" className="p-0 h-auto text-accent" onClick={() => markAsRead(notification.id)}>
                                        {t('markAsRead')}
                                    </Button>
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-muted-foreground py-4">{t('noNewNotifications')}</p>
                    )}
                </div>
                <Button variant="outline" className="w-full mt-4" onClick={() => navigate(allNotificationsLink)}>
                    {t('viewAllNotifications')}
                </Button>
            </PopoverContent>
        </Popover>
    );
};

export default NotificationBell;