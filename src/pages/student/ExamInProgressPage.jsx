import React, { useState, useEffect } from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useParams, useNavigate } from 'react-router-dom';
    import { useI18n } from '@/context/I18nContext';
    import StudentLayout from '@/components/Layout/StudentLayout';
    import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
    import { Button } from '@/components/ui/button';
    import {
      Dialog,
      DialogContent,
      DialogDescription,
      DialogFooter,
      DialogHeader,
      DialogTitle,
      DialogTrigger,
      DialogClose
    } from "@/components/ui/dialog";

    const examsData = {
      1: { subject: 'Advanced Algebra', duration: 90 },
      2: { subject: 'Organic Chemistry', duration: 120 },
      3: { subject: 'Literary Analysis', duration: 90 },
    };

    const ExamInProgressPage = () => {
        const { t } = useI18n();
        const { examId } = useParams();
        const navigate = useNavigate();
        const exam = examsData[examId] || { subject: 'Unknown Exam', duration: 60 };
        const [timeLeft, setTimeLeft] = useState(exam.duration * 60);

        useEffect(() => {
            if (timeLeft <= 0) {
                navigate('/student/my-exams');
                return;
            }
            const timer = setInterval(() => {
                setTimeLeft(prevTime => prevTime - 1);
            }, 1000);
            return () => clearInterval(timer);
        }, [timeLeft, navigate]);

        const formatTime = (seconds) => {
            const h = Math.floor(seconds / 3600);
            const m = Math.floor((seconds % 3600) / 60);
            const s = seconds % 60;
            return [h, m, s].map(v => v < 10 ? '0' + v : v).filter((v,i) => v !== '00' || i > 0).join(':');
        };

        const handleSubmit = () => {
            navigate('/student/my-exams');
        };

        return (
            <>
                <Helmet>
                    <title>{t('examInProgress')}: {exam.subject}</title>
                </Helmet>
                <StudentLayout pageTitle={`${t('exam')}: ${exam.subject}`}>
                    <div className="flex flex-col items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="w-full max-w-4xl"
                        >
                            <Card className="bg-card/80 border-border/20">
                                <CardHeader className="flex flex-row items-center justify-between">
                                    <CardTitle className="text-lg text-white">{t('examInProgress')}</CardTitle>
                                    <div className="text-lg font-mono font-semibold bg-primary/10 text-primary px-4 py-2 rounded-lg">
                                        <span>{t('timeLeft')}: </span>
                                        <span>{formatTime(timeLeft)}</span>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-center py-20 text-muted-foreground">
                                        <p className="text-lg">This is where the exam questions would be displayed.</p>
                                    </div>
                                </CardContent>
                                <CardFooter className="flex justify-end">
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="destructive">{t('submitExam')}</Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>{t('areYouSure')}</DialogTitle>
                                                <DialogDescription>{t('confirmSubmission')}</DialogDescription>
                                            </DialogHeader>
                                            <DialogFooter>
                                                <DialogClose asChild>
                                                    <Button variant="outline">{t('cancel')}</Button>
                                                </DialogClose>
                                                <Button variant="destructive" onClick={handleSubmit}>{t('confirm')}</Button>
                                            </DialogFooter>
                                        </DialogContent>
                                    </Dialog>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    </div>
                </StudentLayout>
            </>
        );
    };

    export default ExamInProgressPage;