import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useNavigate } from 'react-router-dom';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
    import { Eye, Mail, UserPlus } from 'lucide-react';
    import LecturerLayout from '@/components/Layout/LecturerLayout';
    import { useToast } from "@/components/ui/use-toast";

    const studentsData = [
        { id: 'S001', name: 'Ahmed Ali', email: 'ahmed.ali@example.com', course: 'Calculus I', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 'S002', name: 'Fatima Zahra', email: 'fatima.zahra@example.com', course: 'Modern Physics', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 'S003', name: 'Omar Hassan', email: 'omar.hassan@example.com', course: 'Data Structures', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 'S004', name: 'Sara Khan', email: 'sara.khan@example.com', course: 'Calculus I', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 'S005', name: 'Youssef Ibrahim', email: 'youssef.ibrahim@example.com', course: 'Modern Physics', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    ];

    const StudentsPage = () => {
        const { t } = useI18n();
        const { toast } = useToast();
        const navigate = useNavigate();

        const handleAddStudent = () => {
            toast({
                title: t('studentAdded'),
                description: t('notImplementedFeature'),
            });
        };

        const handleSendMessage = (studentName) => {
            toast({
                title: t('messageSent'),
                description: `${t('messageSentTo')} ${studentName}`,
            });
        };

        return (
            <>
                <Helmet>
                    <title>{t('studentsPageTitle')}</title>
                </Helmet>
                <LecturerLayout pageTitle={t('studentsPageTitle')}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="text-xl text-white">{t('students')}</CardTitle>
                                <Button onClick={handleAddStudent}>
                                    <UserPlus className="mr-2 h-4 w-4" /> {t('Add Student')}
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>{t('studentName')}</TableHead>
                                            <TableHead>{t('emailLabel')}</TableHead>
                                            <TableHead>{t('course')}</TableHead>
                                            <TableHead className="text-right">{t('actions')}</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {studentsData.length > 0 ? studentsData.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover" />
                                                        <span className="font-medium text-white">{student.name}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{student.email}</TableCell>
                                                <TableCell>{student.course}</TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex gap-2 justify-end">
                                                        <Button variant="ghost" size="icon" onClick={() => navigate(`/lecturer/students/${student.id}`)}>
                                                            <Eye className="h-4 w-4 text-blue-400" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" onClick={() => handleSendMessage(student.name)}>
                                                            <Mail className="h-4 w-4 text-green-400" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        )) : (
                                            <TableRow>
                                                <TableCell colSpan={4} className="text-center h-24">
                                                    {t('noStudentsFound')}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </motion.div>
                </LecturerLayout>
            </>
        );
    };

    export default StudentsPage;