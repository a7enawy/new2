import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useNavigate } from 'react-router-dom';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
    import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
    import { FileText, CheckCircle, Hourglass, Calendar } from 'lucide-react';
    import StudentLayout from '@/components/Layout/StudentLayout';

    const exams = {
        upcoming: [
            { id: 1, subject: 'Advanced Algebra', date: 'Nov 5, 2025 - 2:00 PM', duration: 90 },
            { id: 2, subject: 'Organic Chemistry', date: 'Nov 8, 2025 - 11:00 AM', duration: 120 },
        ],
        inProgress: [
            { id: 3, subject: 'Literary Analysis', date: 'Started on Oct 20, 2025', timeLeft: 45, duration: 90 }
        ],
        completed: [
            { id: 4, subject: 'Calculus II', date: 'Oct 15, 2025', grade: '88/100 (B+)' },
            { id: 5, subject: 'Introduction to Psychology', date: 'Oct 12, 2025', grade: '92/100 (A-)' },
        ],
    };

    const ExamCard = ({ exam, type }) => {
        const { t } = useI18n();
        const navigate = useNavigate();

        const getButton = () => {
            switch(type) {
                case 'upcoming':
                    return <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => navigate(`/student/exam/${exam.id}/progress`)}>{t('startExam')}</Button>;
                case 'inProgress':
                    return <Button className="w-full" onClick={() => navigate(`/student/exam/${exam.id}/progress`)}>{t('continueExam')}</Button>;
                case 'completed':
                    return <Button variant="outline" className="w-full" onClick={() => navigate(`/student/results/${exam.id}`)}>{t('viewResult')}</Button>;
                default:
                    return null;
            }
        };

        return (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <Card className="bg-card/80 border-border/20">
                    <CardHeader>
                        <CardTitle className="text-lg text-white">{exam.subject}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                        <div className="flex items-center gap-3 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{exam.date}</span>
                        </div>
                        {type !== 'completed' && (
                             <div className="flex items-center gap-3 text-muted-foreground">
                                <Hourglass className="h-4 w-4" />
                                <span>{t('examDuration')}: {exam.duration} {t('minutes')}</span>
                            </div>
                        )}
                        {type === 'completed' && (
                            <div className="flex items-center gap-3 font-semibold text-accent">
                                <CheckCircle className="h-4 w-4" />
                                <span>{t('grade')}: {exam.grade}</span>
                            </div>
                        )}
                    </CardContent>
                    <CardFooter>
                        {getButton()}
                    </CardFooter>
                </Card>
            </motion.div>
        );
    };

    const ExamsList = ({ exams, type }) => {
        const { t } = useI18n();
        if (exams.length === 0) {
            return (
                <div className="text-center py-12 text-muted-foreground">
                    <FileText className="mx-auto h-12 w-12 mb-4" />
                    <p>{t('noExamsFound')}</p>
                </div>
            )
        }
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {exams.map(exam => <ExamCard key={exam.id} exam={exam} type={type} />)}
            </div>
        );
    };

    const MyExamsPage = () => {
        const { t } = useI18n();

        return (
            <>
                <Helmet>
                    <title>{t('myExamsTitle')}</title>
                </Helmet>
                <StudentLayout pageTitle={t('myExamsTitle')}>
                    <Tabs defaultValue="upcoming" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 mb-6">
                            <TabsTrigger value="upcoming">{t('upcoming')}</TabsTrigger>
                            <TabsTrigger value="inProgress">{t('inProgress')}</TabsTrigger>
                            <TabsTrigger value="completed">{t('completed')}</TabsTrigger>
                        </TabsList>
                        <TabsContent value="upcoming">
                            <ExamsList exams={exams.upcoming} type="upcoming" />
                        </TabsContent>
                        <TabsContent value="inProgress">
                            <ExamsList exams={exams.inProgress} type="inProgress" />
                        </TabsContent>
                        <TabsContent value="completed">
                            <ExamsList exams={exams.completed} type="completed" />
                        </TabsContent>
                    </Tabs>
                </StudentLayout>
            </>
        );
    };

    export default MyExamsPage;