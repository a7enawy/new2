import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCog, BookOpenCheck } from 'lucide-react';
import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';

const StatCard = ({ title, value, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
    >
        <Card className="bg-card/80 border-border/20 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <Icon className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold text-white">{value}</div>
            </CardContent>
        </Card>
    </motion.div>
);

const SuperAdminDashboardPage = () => {
    const { t } = useI18n();

    const stats = [
        { title: t('totalStudents'), value: '1,250', icon: Users, delay: 0.2 },
        { title: t('totalLecturers'), value: '75', icon: UserCog, delay: 0.3 },
        { title: t('totalExams'), value: '320', icon: BookOpenCheck, delay: 0.4 },
    ];

    return (
        <>
            <Helmet>
                <title>{t('adminDashboardTitle')}</title>
            </Helmet>
            <SuperAdminLayout pageTitle={t('adminDashboardTitle')}>
                <div className="space-y-8">
                    <motion.h2 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-2xl font-semibold text-white"
                    >
                        {t('platformOverview')}
                    </motion.h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {stats.map(stat => <StatCard key={stat.title} {...stat} />)}
                    </div>
                    {/* Placeholder for more dashboard components */}
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-white">Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Recent activity feed will be displayed here.</p>
                        </CardContent>
                    </Card>
                </div>
            </SuperAdminLayout>
        </>
    );
};

export default SuperAdminDashboardPage;