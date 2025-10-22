import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '@/context/I18nContext';
import LecturerLayout from '@/components/Layout/LecturerLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, Edit, Trash2, BookOpen, FileSignature } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";

const initialExams = [
    { id: 1, title: 'Midterm Exam - Calculus I', date: '2025-11-10', status: 'Scheduled' },
    { id: 2, title: 'Final Exam - Modern Physics', date: '2025-12-15', status: 'Draft' },
];

const initialAssignments = [
    { id: 1, title: 'Assignment 3 - Data Structures', dueDate: '2025-11-15', status: 'Published' },
];

const ContentTable = ({ type, data, t, onEdit, onDelete }) => (
    <Table>
        <TableHeader>
            <TableRow>
                <TableHead>{type === 'exams' ? t('examTitle') : t('assignmentTitle')}</TableHead>
                <TableHead>{type === 'exams' ? t('date') : t('dueDate')}</TableHead>
                <TableHead>{t('status')}</TableHead>
                <TableHead className="text-right">{t('actions')}</TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {data.length > 0 ? data.map((item) => (
                <TableRow key={item.id}>
                    <TableCell className="font-medium text-white">{item.title}</TableCell>
                    <TableCell>{item.date || item.dueDate}</TableCell>
                    <TableCell>
                        <span className={`px-2 py-1 text-xs rounded-full ${item.status === 'Published' || item.status === 'Scheduled' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                            {t(item.status.toLowerCase())}
                        </span>
                    </TableCell>
                    <TableCell className="text-right">
                        <div className="flex gap-2 justify-end">
                            <Button variant="ghost" size="icon" onClick={() => onEdit(item.id, type)}><Edit className="h-4 w-4 text-blue-400" /></Button>
                            <Dialog>
                                <DialogTrigger asChild><Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-red-500" /></Button></DialogTrigger>
                                <DialogContent className="sm:max-w-md bg-card border-border/30 text-white">
                                    <DialogHeader><DialogTitle>{t('confirmDelete')}</DialogTitle><DialogDescription>{t('areYouSureDelete')}</DialogDescription></DialogHeader>
                                    <DialogFooter>
                                        <DialogClose asChild><Button variant="outline">{t('cancel')}</Button></DialogClose>
                                        <DialogClose asChild><Button variant="destructive" onClick={() => onDelete(item.id, type)}>{t('delete')}</Button></DialogClose>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </TableCell>
                </TableRow>
            )) : (
                <TableRow><TableCell colSpan="4" className="text-center h-24 text-muted-foreground">{type === 'exams' ? t('noExamsCreated') : t('noAssignmentsCreated')}</TableCell></TableRow>
            )}
        </TableBody>
    </Table>
);

const ManageContentPage = () => {
    const { t } = useI18n();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [exams, setExams] = React.useState(initialExams);
    const [assignments, setAssignments] = React.useState(initialAssignments);

    const handleEdit = (id, type) => {
        if (type === 'exams') navigate(`/lecturer/manage-content/edit-exam/${id}`);
        else navigate(`/lecturer/manage-content/edit-assignment/${id}`);
    };

    const handleDelete = (id, type) => {
        if (type === 'exams') setExams(exams.filter(e => e.id !== id));
        else setAssignments(assignments.filter(a => a.id !== id));
        toast({ title: t('itemDeleted'), variant: 'destructive' });
    };

    return (
        <>
            <Helmet><title>{t('manageMyContent')}</title></Helmet>
            <LecturerLayout pageTitle={t('manageMyContent')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Tabs defaultValue="exams" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 mb-6">
                            <TabsTrigger value="exams"><BookOpen className="mr-2 h-4 w-4" /> {t('manageExams')}</TabsTrigger>
                            <TabsTrigger value="assignments"><FileSignature className="mr-2 h-4 w-4" /> {t('manageAssignments')}</TabsTrigger>
                        </TabsList>
                        <TabsContent value="exams">
                            <Card className="bg-card/80 border-border/20">
                                <CardHeader className="flex flex-row items-center justify-between">
                                    <CardTitle className="text-xl text-white">{t('manageExams')}</CardTitle>
                                    <Button onClick={() => navigate('/lecturer/manage-content/create-exam')}><PlusCircle className="mr-2 h-4 w-4" /> {t('createNewExam')}</Button>
                                </CardHeader>
                                <CardContent>
                                    <ContentTable type="exams" data={exams} t={t} onEdit={handleEdit} onDelete={handleDelete} />
                                </CardContent>
                            </Card>
                        </TabsContent>
                        <TabsContent value="assignments">
                            <Card className="bg-card/80 border-border/20">
                                <CardHeader className="flex flex-row items-center justify-between">
                                    <CardTitle className="text-xl text-white">{t('manageAssignments')}</CardTitle>
                                    <Button onClick={() => navigate('/lecturer/manage-content/create-assignment')}><PlusCircle className="mr-2 h-4 w-4" /> {t('createNewAssignment')}</Button>
                                </CardHeader>
                                <CardContent>
                                    <ContentTable type="assignments" data={assignments} t={t} onEdit={handleEdit} onDelete={handleDelete} />
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </motion.div>
            </LecturerLayout>
        </>
    );
};

export default ManageContentPage;