import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { useAuth } from '@/context/AuthContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { CalendarDays, FileText, Clock, ArrowRight } from 'lucide-react';
    import LecturerLayout from '@/components/Layout/LecturerLayout';
    import { useToast } from "@/components/ui/use-toast";
    import { useNavigate } from 'react-router-dom';

    const upcomingClasses = [
        { id: 1, course: 'Modern Physics', time: 'Tue, Oct 29 - 10:00 AM' },
        { id: 2, course: 'Advanced Calculus', time: 'Wed, Oct 30 - 02:00 PM' },
    ];

    const recentSubmissions = [
        { id: 1, student: 'Ahmed Ali', course: 'Data Structures', assignment: 'Assignment 3', date: 'Oct 27, 2025' },
        { id: 2, student: 'Fatima Zahra', course: 'Algorithms', assignment: 'Project Proposal', date: 'Oct 26, 2025' },
    ];

    const LecturerDashboardPage = () => {
        const { t } = useI18n();
        const { user } = useAuth();
        const { toast } = useToast();
        const navigate = useNavigate();

        const handleViewClass = () => {
            toast({
                title: t('viewingClassDetails'),
                description: t('notImplementedFeature'),
            });
        };
        
        const handleGradeSubmission = (submissionId) => {
            navigate('/lecturer/grades');
        };

        const welcomeMessage = user ? t('welcomeLecturer', { name: user.name }) : t('welcomeLecturer', { name: 'Lecturer' });

        return (
            <>
                <Helmet>
                    <title>{t('lecturerDashboardTitle')}</title>
                </Helmet>
                <LecturerLayout pageTitle={t('lecturerDashboardTitle')}>
                    <div className="space-y-8">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ duration: 0.5 }}
                            className="text-xl md:text-2xl font-semibold text-white mb-6"
                        >
                            {welcomeMessage}
                        </motion.h2>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                                <Card className="bg-card/80 border-border/20">
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-lg text-muted-foreground">{t('upcomingClasses')}</CardTitle>
                                        <CalendarDays className="h-5 w-5 text-primary" />
                                    </CardHeader>
                                    <CardContent>
                                        {upcomingClasses.length > 0 ? (
                                            <ul className="space-y-3 mt-4">
                                                {upcomingClasses.map(cl => (
                                                    <li key={cl.id} className="flex items-center justify-between p-3 bg-background/50 rounded-md">
                                                        <div>
                                                            <p className="font-semibold text-white">{cl.course}</p>
                                                            <p className="text-sm text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> {cl.time}</p>
                                                        </div>
                                                        <Button variant="ghost" size="icon" onClick={handleViewClass}><ArrowRight className="h-4 w-4" /></Button>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="text-muted-foreground mt-4">{t('noClassesFound')}</p>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>

                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                                <Card className="bg-card/80 border-border/20">
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-lg text-muted-foreground">{t('recentSubmissions')}</CardTitle>
                                        <FileText className="h-5 w-5 text-accent" />
                                    </CardHeader>
                                    <CardContent>
                                        {recentSubmissions.length > 0 ? (
                                            <ul className="space-y-3 mt-4">
                                                {recentSubmissions.map(sub => (
                                                    <li key={sub.id} className="flex flex-col p-3 bg-background/50 rounded-md">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <p className="font-semibold text-white">{sub.student} - {sub.assignment}</p>
                                                            <Button variant="outline" size="sm" onClick={() => handleGradeSubmission(sub.id)}>{t('gradeSubmission')}</Button>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground">{t('course')}: {sub.course} &bull; {t('submissionDate')}: {sub.date}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="text-muted-foreground mt-4">{t('noSubmissionsFound')}</p>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </div>
                    </div>
                </LecturerLayout>
            </>
        );
    };

    export default LecturerDashboardPage;