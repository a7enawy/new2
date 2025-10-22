import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useParams, Link } from 'react-router-dom';
    import { useI18n } from '@/context/I18nContext';
    import LecturerLayout from '@/components/Layout/LecturerLayout';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Button } from '@/components/ui/button';
    import { ArrowLeft, GraduationCap, BarChart2, Mail } from 'lucide-react';
    import { useToast } from "@/components/ui/use-toast";

    const studentsData = {
        'S001': { name: 'Ahmed Ali', email: 'ahmed.ali@example.com', course: 'Calculus I', enrollmentDate: '2025-09-01', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        'S002': { name: 'Fatima Zahra', email: 'fatima.zahra@example.com', course: 'Modern Physics', enrollmentDate: '2025-09-01', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        'S003': { name: 'Omar Hassan', email: 'omar.hassan@example.com', course: 'Data Structures', enrollmentDate: '2025-09-01', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        'S004': { name: 'Sara Khan', email: 'sara.khan@example.com', course: 'Calculus I', enrollmentDate: '2025-09-01', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        'S005': { name: 'Youssef Ibrahim', email: 'youssef.ibrahim@example.com', course: 'Modern Physics', enrollmentDate: '2025-09-01', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    };

    const StudentDetailsPage = () => {
        const { t } = useI18n();
        const { studentId } = useParams();
        const { toast } = useToast();
        const student = studentsData[studentId] || studentsData['S001'];
        
        const handleSendMessage = () => {
            toast({
                title: t('messageSent'),
                description: `${t('sendMessage')} to ${student.name}`
            });
        }

        return (
            <>
                <Helmet>
                    <title>{t('studentDetails')}: {student.name}</title>
                </Helmet>
                <LecturerLayout pageTitle={t('studentDetails')}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex justify-between items-center mb-6">
                            <Button asChild variant="outline">
                                <Link to="/lecturer/students">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back to Students
                                </Link>
                            </Button>
                            <Button onClick={handleSendMessage}>
                                <Mail className="mr-2 h-4 w-4" />
                                {t('sendMessage')}
                            </Button>
                        </div>
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader className="text-center">
                                <img src={student.avatar} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary object-cover" alt="Student profile picture" />
                                <CardTitle className="text-2xl text-white">{student.name}</CardTitle>
                                <p className="text-muted-foreground">{student.email}</p>
                            </CardHeader>
                            <CardContent className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                                <div className="p-4 bg-background/50 rounded-lg">
                                    <GraduationCap className="h-8 w-8 mx-auto text-primary mb-2" />
                                    <p className="text-sm text-muted-foreground">{t('course')}</p>
                                    <p className="text-lg font-semibold text-white">{student.course}</p>
                                </div>
                                <div className="p-4 bg-background/50 rounded-lg">
                                    <BarChart2 className="h-8 w-8 mx-auto text-accent mb-2" />
                                    <p className="text-sm text-muted-foreground">{t('averageGrade')}</p>
                                    <p className="text-lg font-semibold text-white">85%</p>
                                </div>
                                <div className="p-4 bg-background/50 rounded-lg">
                                    <BarChart2 className="h-8 w-8 mx-auto text-yellow-400 mb-2" />
                                    <p className="text-sm text-muted-foreground">{t('progress')}</p>
                                    <p className="text-lg font-semibold text-white">75%</p>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </LecturerLayout>
            </>
        );
    };

    export default StudentDetailsPage;