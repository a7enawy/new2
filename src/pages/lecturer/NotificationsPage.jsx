import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import LecturerLayout from '@/components/Layout/LecturerLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCheck, BellRing, UserCheck, FileCheck2 } from 'lucide-react';

const initialNotifications = [
    { id: 1, text: 'Ahmed Ali has submitted their work for Calculus II.', time: '30 minutes ago', read: false, type: 'submission' },
    { id: 2, text: 'Your external exam "Survey on Modern Teaching Methods" has been approved.', time: '5 hours ago', read: true, type: 'exam' },
    { id: 3, text: 'A new student, Sara Ahmed, has enrolled in your course.', time: '2 days ago', read: true, type: 'student' },
];

const notificationIcons = {
    submission: <FileCheck2 className="h-5 w-5 text-blue-400" />,
    exam: <BellRing className="h-5 w-5 text-green-400" />,
    student: <UserCheck className="h-5 w-5 text-purple-400" />,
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
            <LecturerLayout pageTitle={t('allNotifications')}>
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
            </LecturerLayout>
        </>
    );
};

export default NotificationsPage;