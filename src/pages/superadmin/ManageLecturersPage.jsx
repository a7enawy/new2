import React, { useState } from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
    import { UserPlus, Edit, Trash2 } from 'lucide-react';
    import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
    import { useToast } from '@/components/ui/use-toast';
    import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';

    const initialLecturersData = [
        { id: 1, name: 'Dr. Ahmed Kamal', email: 'ahmed.kamal@cambridge.edu', faculty: 'Computer Science', phone: '0791234567', avatar: 'https://images.unsplash.com/photo-1580894732444-84cf4b98cd86?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { id: 2, name: 'Dr. Fatima Ali', email: 'fatima.ali@cambridge.edu', faculty: 'Engineering', phone: '0781234567', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    ];

    const LecturerForm = ({ lecturer, onSave, onCancel }) => {
        const { t } = useI18n();
        const [formData, setFormData] = useState(lecturer || { name: '', email: '', faculty: '', phone: '', avatar: '' });

        const handleChange = (e) => {
            const { id, value } = e.target;
            setFormData(prev => ({ ...prev, [id]: value }));
        };

        const handleSubmit = () => {
            onSave(formData);
        };

        return (
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right text-muted-foreground">{t('fullName')}</Label>
                    <Input id="name" value={formData.name} onChange={handleChange} className="col-span-3 bg-background/50" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right text-muted-foreground">{t('emailLabel')}</Label>
                    <Input id="email" value={formData.email} onChange={handleChange} className="col-span-3 bg-background/50" />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="phone" className="text-right text-muted-foreground">{t('phoneNumber')}</Label>
                    <Input id="phone" value={formData.phone} onChange={handleChange} className="col-span-3 bg-background/50" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="faculty" className="text-right text-muted-foreground">{t('faculty')}</Label>
                    <Input id="faculty" value={formData.faculty} onChange={handleChange} className="col-span-3 bg-background/50" />
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="secondary" onClick={onCancel}>{t('cancel')}</Button>
                    </DialogClose>
                    <Button onClick={handleSubmit}>{t('saveChanges')}</Button>
                </DialogFooter>
            </div>
        );
    };

    const ManageLecturersPage = () => {
        const { t } = useI18n();
        const { toast } = useToast();
        const [lecturers, setLecturers] = useState(initialLecturersData);
        const [dialogState, setDialogState] = useState({ open: false, mode: null, data: null });

        const handleSave = (data) => {
            const defaultAvatar = 'https://images.unsplash.com/photo-1544717297-fa95b9ee9643?q=80&w=2940&auto=format&fit=crop';
            if (dialogState.mode === 'add') {
                setLecturers([...lecturers, { ...data, id: Date.now(), avatar: defaultAvatar }]);
                toast({ title: t('userAdded') });
            } else if (dialogState.mode === 'edit') {
                setLecturers(lecturers.map(l => l.id === data.id ? data : l));
                toast({ title: t('userUpdated') });
            }
            setDialogState({ open: false, mode: null, data: null });
        };

        const handleDelete = (id) => {
            setLecturers(lecturers.filter(l => l.id !== id));
            toast({ title: t('userDeleted'), variant: 'destructive' });
        };

        return (
            <>
                <Helmet>
                    <title>{t('manageLecturers')}</title>
                </Helmet>
                <SuperAdminLayout pageTitle={t('manageLecturers')}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="text-xl text-white">{t('lecturers')}</CardTitle>
                                <Button onClick={() => setDialogState({ open: true, mode: 'add', data: null })}>
                                    <UserPlus className="mr-2 h-4 w-4" /> {t('addNewLecturer')}
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader><TableRow><TableHead>{t('fullName')}</TableHead><TableHead>{t('emailLabel')}</TableHead><TableHead>{t('phoneNumber')}</TableHead><TableHead>{t('faculty')}</TableHead><TableHead className="text-right">{t('actions')}</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        {lecturers.map((lecturer) => (
                                            <TableRow key={lecturer.id}>
                                                <TableCell>
                                                    <div className="flex items-center gap-3">
                                                        <img src={lecturer.avatar} alt={lecturer.name} className="w-10 h-10 rounded-full object-cover" />
                                                        <span className="font-medium">{lecturer.name}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{lecturer.email}</TableCell>
                                                <TableCell>{lecturer.phone}</TableCell>
                                                <TableCell>{lecturer.faculty}</TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex gap-2 justify-end">
                                                        <Button variant="ghost" size="icon" onClick={() => setDialogState({ open: true, mode: 'edit', data: lecturer })}>
                                                            <Edit className="h-4 w-4 text-blue-400" />
                                                        </Button>
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-red-500" /></Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="sm:max-w-[425px] bg-card border-border/30 text-white">
                                                                <DialogHeader><DialogTitle>{t('confirmDelete')}</DialogTitle><DialogDescription>{t('areYouSureDeleteUser')}</DialogDescription></DialogHeader>
                                                                <DialogFooter>
                                                                    <DialogClose asChild><Button variant="secondary">{t('cancel')}</Button></DialogClose>
                                                                    <DialogClose asChild><Button variant="destructive" onClick={() => handleDelete(lecturer.id)}>{t('delete')}</Button></DialogClose>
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

                <Dialog open={dialogState.open} onOpenChange={(open) => !open && setDialogState({ open: false, mode: null, data: null })}>
                    <DialogContent className="sm:max-w-[425px] bg-card border-border/30 text-white">
                        <DialogHeader>
                            <DialogTitle>{dialogState.mode === 'add' ? t('addLecturer') : t('editLecturer')}</DialogTitle>
                        </DialogHeader>
                        <LecturerForm lecturer={dialogState.data} onSave={handleSave} onCancel={() => setDialogState({ open: false, mode: null, data: null })} />
                    </DialogContent>
                </Dialog>
            </>
        );
    };

    export default ManageLecturersPage;