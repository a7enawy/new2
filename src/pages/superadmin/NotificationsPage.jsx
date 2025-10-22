import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCheck, BellRing, UserPlus, DollarSign, FileWarning } from 'lucide-react';

const initialNotifications = [
    { id: 1, text: 'A new external exam "Advanced AI Concepts Quiz" is ready for review.', time: '1 hour ago', read: false, type: 'review' },
    { id: 2, text: 'A payment of 50 JOD has been received from Ahmed Ali.', time: '4 hours ago', read: false, type: 'payment' },
    { id: 3, text: 'A new lecturer, Dr. John Doe, has been added.', time: '1 day ago', read: true, type: 'user' },
    { id: 4, text: 'Database backup completed successfully.', time: '2 days ago', read: true, type: 'system' },
];

const notificationIcons = {
    review: <FileWarning className="h-5 w-5 text-yellow-400" />,
    payment: <DollarSign className="h-5 w-5 text-green-400" />,
    user: <UserPlus className="h-5 w-5 text-blue-400" />,
    system: <BellRing className="h-5 w-5 text-purple-400" />,
    default: <BellRing className="h-5 w-5 text-gray-400" />,
};

const NotificationsPage = () => {
    const { t } = useI18n();
    const [notifications, setNotifications] = useState(initialNotifications);

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    return (
        <>
            <Helmet>
                <title>{t('notifications')}</title>
            </Helmet>
            <SuperAdminLayout pageTitle={t('allNotifications')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-xl text-white">{t('notifications')}</CardTitle>
                            <Button variant="outline" onClick={markAllAsRead}>
                                <CheckCheck className="mr-2 h-4 w-4" /> {t('markAllAsRead')}
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {notifications.length > 0 ? notifications.map(notification => (
                                    <div key={notification.id} className={`flex items-start gap-4 p-4 rounded-lg border border-transparent transition-colors ${!notification.read ? 'bg-primary/10 border-primary/30' : 'bg-background/30'}`}>
                                        <div className="mt-1">
                                            {notificationIcons[notification.type] || notificationIcons.default}
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white">{notification.text}</p>
                                            <p className="text-sm text-muted-foreground mt-1">{notification.time}</p>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="text-center py-12 text-muted-foreground">
                                        <BellRing className="mx-auto h-12 w-12 mb-4" />
                                        <h3 className="text-lg font-semibold text-white">{t('noNotifications')}</h3>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </SuperAdminLayout>
        </>
    );
};

export default NotificationsPage;