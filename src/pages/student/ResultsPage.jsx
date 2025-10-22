import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { CheckCircle, XCircle, Calendar, BookOpen, TrendingUp, BarChart2, Hourglass } from 'lucide-react';
import StudentLayout from '@/components/Layout/StudentLayout';
import { useNavigate } from 'react-router-dom';

const initialStudentResults = [
    { id: 1, subject: 'Calculus II', date: 'Oct 15, 2025', grade: 88, maxGrade: 100, status: 'passed', appealStatus: null },
    { id: 2, subject: 'Introduction to Psychology', date: 'Oct 12, 2025', grade: 92, maxGrade: 100, status: 'passed', appealStatus: 'approved' },
    { id: 3, subject: 'Data Structures', date: 'Sep 28, 2025', grade: 45, maxGrade: 100, status: 'failed', appealStatus: 'pending_lecturer' },
    { id: 4, subject: 'Linear Algebra', date: 'Sep 20, 2025', grade: 78, maxGrade: 100, status: 'passed', appealStatus: null },
];

const ResultsPage = () => {
    const { t } = useI18n();
    const navigate = useNavigate();
    const [studentResults] = useState(initialStudentResults);

    const averageGrade = studentResults.length > 0 ? studentResults.reduce((acc, curr) => acc + curr.grade, 0) / studentResults.length : 0;
    const totalExams = studentResults.length;
    const passedCount = studentResults.filter(r => r.status === 'passed').length;

    const AppealStatusBadge = ({ status }) => {
        if (!status) return null;
        
        const statusMap = {
            pending_lecturer: { text: t('appealPendingLecturer'), icon: Hourglass, color: 'text-yellow-400' },
            pending_admin: { text: t('appealPendingAdmin'), icon: Hourglass, color: 'text-orange-400' },
            approved: { text: t('appealApproved'), icon: CheckCircle, color: 'text-green-400' },
            rejected: { text: t('appealRejected'), icon: XCircle, color: 'text-red-400' },
        };

        const currentStatus = statusMap[status];

        return (
            <div className={`flex items-center gap-2 text-xs font-medium ${currentStatus.color}`}>
                <currentStatus.icon className="h-3 w-3" />
                <span>{currentStatus.text}</span>
            </div>
        );
    };

    return (
        <>
            <Helmet>
                <title>{t('resultsPageTitle')}</title>
            </Helmet>
            <StudentLayout pageTitle={t('resultsPageTitle')}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                        <Card className="bg-card/80 border-border/20 p-4">
                            <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
                                <CardTitle className="text-base font-medium text-muted-foreground">{t('averageGrade')}</CardTitle>
                                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="text-3xl font-bold text-white">{averageGrade.toFixed(2)}%</div>
                            </CardContent>
                        </Card>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                        <Card className="bg-card/80 border-border/20 p-4">
                            <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
                                <CardTitle className="text-base font-medium text-muted-foreground">{t('totalExams')}</CardTitle>
                                <BookOpen className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="text-3xl font-bold text-white">{totalExams}</div>
                            </CardContent>
                        </Card>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                        <Card className="bg-card/80 border-border/20 p-4">
                            <CardHeader className="flex flex-row items-center justify-between p-0 mb-4">
                                <CardTitle className="text-base font-medium text-muted-foreground">{t('passed')}</CardTitle>
                                <CheckCircle className="h-4 w-4 text-green-500" />
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="text-3xl font-bold text-white">{passedCount}</div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                    {studentResults.map((result, index) => (
                        <motion.div 
                            key={result.id} 
                            initial={{ opacity: 0, y: 20 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ duration: 0.5, delay: 0.1 * index }}
                        >
                            <Card className="flex flex-col h-full bg-card/80 border-border/20 overflow-hidden">
                                <CardHeader className="pb-3">
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-xl text-white">{result.subject}</CardTitle>
                                        <AppealStatusBadge status={result.appealStatus} />
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-2 text-sm p-6">
                                    <div className="flex items-center gap-3 text-muted-foreground">
                                        <Calendar className="h-4 w-4" />
                                        <span>{t('date')}: {result.date}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-white font-semibold">
                                        <BarChart2 className="h-4 w-4" />
                                        <span>{t('grade')}: {result.grade}/{result.maxGrade}</span>
                                    </div>
                                    <div className={`flex items-center gap-3 font-semibold ${result.status === 'passed' ? 'text-green-500' : 'text-red-500'}`}>
                                        {result.status === 'passed' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                                        <span>{t('status')}: {result.status === 'passed' ? t('passed') : t('failed')}</span>
                                    </div>
                                </CardContent>
                                <CardFooter className="p-0">
                                    <Button className="w-full rounded-t-none" variant="outline" onClick={() => navigate(`/student/results/${result.id}`)}>{t('viewDetails')}</Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </StudentLayout>
        </>
    );
};

export default ResultsPage;