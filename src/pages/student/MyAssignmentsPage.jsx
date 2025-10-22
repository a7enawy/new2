import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import StudentLayout from '@/components/Layout/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileSignature, Calendar, Upload, CheckCircle } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";

const assignments = [
    { id: 1, title: 'Data Structures - Report', course: 'CS101', dueDate: '2025-11-15', status: 'Pending' },
    { id: 2, title: 'Modern Physics - Lab Report', course: 'PHY203', dueDate: '2025-10-20', status: 'Submitted', submittedOn: '2025-10-19' },
];

const MyAssignmentsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();

    const handleUpload = (title) => {
        toast({ title: t('notImplementedFeature'), description: `Upload for: ${title}` });
    };

    return (
        <>
            <Helmet>
                <title>{t('myAssignments')}</title>
            </Helmet>
            <StudentLayout pageTitle={t('myAssignments')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
                    {assignments.map(item => (
                        <Card key={item.id} className="bg-card/80 border-border/20">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center gap-3">
                                    <FileSignature className="h-6 w-6 text-primary" />
                                    {item.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-3 text-muted-foreground">
                                    <Calendar className="h-4 w-4" />
                                    <p>{t('dueDate')}: {item.dueDate}</p>
                                </div>
                                {item.status === 'Submitted' && (
                                     <div className="flex items-center gap-3 text-green-400 mt-2">
                                        <CheckCircle className="h-4 w-4" />
                                        <p>{t('submittedOn')}: {item.submittedOn}</p>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter>
                                {item.status === 'Pending' && (
                                    <Button onClick={() => handleUpload(item.title)}>
                                        <Upload className="mr-2 h-4 w-4" />
                                        {t('submitAssignment')}
                                    </Button>
                                )}
                                {item.status === 'Submitted' && (
                                    <Button variant="outline" disabled>{t('assignmentSubmitted')}</Button>
                                )}
                            </CardFooter>
                        </Card>
                    ))}
                </motion.div>
            </StudentLayout>
        </>
    );
};

export default MyAssignmentsPage;