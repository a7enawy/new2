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
import { PlusCircle, Edit, Trash2 } from 'lucide-react';

const initialAssignments = [
    { id: 1, title: 'Data Structures Report', lecturer: 'Dr. Ahmed Kamal', dueDate: '2025-11-15' },
    { id: 2, title: 'Physics Lab Report', lecturer: 'Dr. Fatima Ali', dueDate: '2025-11-20' },
];

const AdminManageAssignmentsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();
    const [assignments, setAssignments] = useState(initialAssignments);

    const handleDelete = (id) => {
        setAssignments(assignments.filter(a => a.id !== id));
        toast({ title: t('itemDeleted'), variant: 'destructive' });
    };

    return (
        <>
            <Helmet><title>{t('manageAssignments')}</title></Helmet>
            <SuperAdminLayout pageTitle={t('manageAssignments')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-xl text-white">{t('assignments')}</CardTitle>
                            <Button><PlusCircle className="mr-2 h-4 w-4" /> {t('createNewAssignment')}</Button>
                        </CardHeader>
                        <CardContent>
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>{t('assignmentTitle')}</TableHead>
                                        <TableHead>{t('lecturers')}</TableHead>
                                        <TableHead>{t('dueDate')}</TableHead>
                                        <TableHead className="text-right">{t('actions')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {assignments.map(item => (
                                        <TableRow key={item.id}>
                                            <TableCell className="font-medium text-white">{item.title}</TableCell>
                                            <TableCell>{item.lecturer}</TableCell>
                                            <TableCell>{item.dueDate}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex gap-1 justify-end">
                                                    <Button variant="ghost" size="icon"><Edit className="h-4 w-4 text-blue-400" /></Button>
                                                    <Dialog>
                                                        <DialogTrigger asChild><Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-red-500" /></Button></DialogTrigger>
                                                        <DialogContent className="sm:max-w-md bg-card border-border/30 text-white">
                                                            <DialogHeader><DialogTitle>{t('confirmDelete')}</DialogTitle><DialogDescription>{t('areYouSureDelete')}</DialogDescription></DialogHeader>
                                                            <DialogFooter>
                                                                <DialogClose asChild><Button variant="outline">{t('cancel')}</Button></DialogClose>
                                                                <DialogClose asChild><Button variant="destructive" onClick={() => handleDelete(item.id)}>{t('delete')}</Button></DialogClose>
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

export default AdminManageAssignmentsPage;