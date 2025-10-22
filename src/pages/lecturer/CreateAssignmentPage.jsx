import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useI18n } from '@/context/I18nContext';
import LecturerLayout from '@/components/Layout/LecturerLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/components/ui/use-toast";
import { ArrowLeft, Upload } from 'lucide-react';

const CreateAssignmentPage = () => {
    const { t } = useI18n();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSave = () => {
        toast({ title: t('assignmentSaved') });
        navigate('/lecturer/manage-content');
    };

    return (
        <>
            <Helmet><title>{t('createNewAssignment')}</title></Helmet>
            <LecturerLayout pageTitle={t('createNewAssignment')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
                    <Button asChild variant="outline">
                        <Link to="/lecturer/manage-content">
                            <ArrowLeft className="mr-2 h-4 w-4" />Back to Content Management
                        </Link>
                    </Button>
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-xl text-white">{t('assignmentDetails')}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="title">{t('assignmentTitle')}</Label>
                                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="description">{t('assignmentDescription')}</Label>
                                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="dueDate">{t('dueDate')}</Label>
                                <Input id="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>{t('uploadAssignmentFile')}</Label>
                                <Button variant="outline" className="w-full">
                                    <Upload className="mr-2 h-4 w-4" /> {t('uploadFile')}
                                </Button>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end">
                            <Button onClick={handleSave}>{t('saveChanges')}</Button>
                        </CardFooter>
                    </Card>
                </motion.div>
            </LecturerLayout>
        </>
    );
};

export default CreateAssignmentPage;