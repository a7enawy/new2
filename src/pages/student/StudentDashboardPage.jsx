import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { useAuth } from '@/context/AuthContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
    import { Clock, FileText } from 'lucide-react';
    import StudentLayout from '@/components/Layout/StudentLayout';
    import { useNavigate } from 'react-router-dom';

    const StudentDashboardPage = () => {
        const { t } = useI18n();
        const { user } = useAuth();
        const navigate = useNavigate();

        const welcomeMessage = user ? t('welcomeStudent', { name: user.name }) : t('welcomeStudent', { name: 'Student' });

        return (
            <>
                <Helmet>
                    <title>{t('studentDashboardTitle')}</title>
                </Helmet>
                <StudentLayout pageTitle={welcomeMessage}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                            <Card className="bg-card/80 border-border/20">
                                <CardHeader className="flex flex-row items-center justify-between pb-4">
                                    <CardTitle className="text-lg text-white">{t('upcomingExams')}</CardTitle>
                                    <Button variant="link" className="p-0 h-auto text-primary text-sm" onClick={() => navigate('/student/my-exams')}>{t('viewAll')}</Button>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-4">
                                        <div className="bg-primary/10 text-primary p-3 rounded-lg"><Clock /></div>
                                        <div>
                                            <p className="font-semibold text-white">{t('examSubject')}</p>
                                            <p className="text-sm text-muted-foreground">{t('examDate')}</p>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => navigate('/student/exam/1/progress')}>{t('startExam')}</Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}>
                            <Card className="bg-card/80 border-border/20">
                                <CardHeader className="flex flex-row items-center justify-between pb-4">
                                    <CardTitle className="text-lg text-white">{t('recentResults')}</CardTitle>
                                    <Button variant="link" className="p-0 h-auto text-primary text-sm" onClick={() => navigate('/student/results')}>{t('viewAll')}</Button>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center gap-4">
                                        <div className="bg-primary/10 text-primary p-3 rounded-lg"><FileText /></div>
                                        <div>
                                            <p className="font-semibold text-white">{t('resultSubject')}</p>
                                            <p className="text-sm text-muted-foreground">{t('resultDate')}</p>
                                            <p className="text-sm font-bold text-accent mt-1">{t('resultGrade')}</p>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button variant="outline" className="w-full" onClick={() => navigate('/student/results/1')}>{t('viewDetails')}</Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    </div>
                </StudentLayout>
            </>
        );
    };

    export default StudentDashboardPage;