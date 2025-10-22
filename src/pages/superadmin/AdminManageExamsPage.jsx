import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { PlusCircle, Edit, Trash2, Pause, Play, DollarSign, Zap } from 'lucide-react';

const initialExams = [
    { id: 1, title: 'Calculus I Midterm', lecturer: 'Dr. Fatima Ali', date: '2025-11-10', status: 'Scheduled', type: 'Paid' },
    { id: 2, title: 'Modern Physics Final', lecturer: 'Dr. Ahmed Kamal', date: '2025-12-15', status: 'Draft', type: 'Free' },
    { id: 3, title: 'Data Structures Quiz', lecturer: 'Dr. Ahmed Kamal', date: '2025-11-05', status: 'Paused', type: 'Free' },
];

const AdminManageExamsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();
    const [exams, setExams] = useState(initialExams);

    const handleDelete = (id) => {
        setExams(exams.filter(e => e.id !== id));
        toast({ title: t('itemDeleted'), variant: 'destructive' });
    };

    const togglePause = (id) => {
        setExams(exams.map(e => e.id === id ? { ...e, status: e.status === 'Paused' ? 'Scheduled' : 'Paused' } : e));
    };

    const toggleType = (id) => {
        setExams(exams.map(e => e.id === id ? { ...e, type: e.type === 'Paid' ? 'Free' : 'Paid' } : e));
    };

    const StatusBadge = ({ status }) => {
        const statusMap = {
            Scheduled: { color: 'blue' },
            Paused: { color: 'yellow' },
            Published: { color: 'green' },
            Draft: { color: 'gray' }
        };
        const { color } = statusMap[status] || { color: 'gray' };
        return (
            <span className={`px-2 py-1 text-xs rounded-full bg-${color}-500/20 text-${color}-400`}>
                {t(status.toLowerCase())}
            </span>
        );
    };

    return (
        <>
            <Helmet><title>{t('manageExams')}</title></Helmet>
            <SuperAdminLayout pageTitle={t('manageExams')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-xl text-white">{t('exams')}</CardTitle>
                            <Button><PlusCircle className="mr-2 h-4 w-4" /> {t('createNewExam')}</Button>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>{t('examTitle')}</TableHead>
                                        <TableHead>{t('lecturers')}</TableHead>
                                        <TableHead>{t('date')}</TableHead>
                                        <TableHead>{t('status')}</TableHead>
                                        <TableHead>{t('type')}</TableHead>
                                        <TableHead className="text-right">{t('actions')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {exams.map(exam => (
                                        <TableRow key={exam.id}>
                                            <TableCell className="font-medium text-white">{exam.title}</TableCell>
                                            <TableCell>{exam.lecturer}</TableCell>
                                            <TableCell>{exam.date}</TableCell>
                                            <TableCell><StatusBadge status={exam.status} /></TableCell>
                                            <TableCell>{t(exam.type.toLowerCase())}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex gap-1 justify-end">
                                                    <Button variant="ghost" size="icon" onClick={() => toggleType(exam.id)} title={exam.type === 'Paid' ? 'Set Free' : 'Set Paid'}>{exam.type === 'Paid' ? <Zap className="h-4 w-4 text-gray-400" /> : <DollarSign className="h-4 w-4 text-green-400" />}</Button>
                                                    <Button variant="ghost" size="icon" onClick={() => togglePause(exam.id)} title={exam.status === 'Paused' ? 'Resume' : 'Pause'}>{exam.status === 'Paused' ? <Play className="h-4 w-4 text-green-400" /> : <Pause className="h-4 w-4 text-yellow-400" />}</Button>
                                                    <Button variant="ghost" size="icon"><Edit className="h-4 w-4 text-blue-400" /></Button>
                                                    <Dialog>
                                                        <DialogTrigger asChild><Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-red-500" /></Button></DialogTrigger>
                                                        <DialogContent className="sm:max-w-md bg-card border-border/30 text-white">
                                                            <DialogHeader><DialogTitle>{t('confirmDelete')}</DialogTitle><DialogDescription>{t('areYouSureDelete')}</DialogDescription></DialogHeader>
                                                            <DialogFooter>
                                                                <DialogClose asChild><Button variant="outline">{t('cancel')}</Button></DialogClose>
                                                                <DialogClose asChild><Button variant="destructive" onClick={() => handleDelete(exam.id)}>{t('delete')}</Button></DialogClose>
                                                            </DialogFooter>
                                                        </DialogContent>
                                                    </Dialog>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </motion.div>
            </SuperAdminLayout>
        </>
    );
};

export default AdminManageExamsPage;