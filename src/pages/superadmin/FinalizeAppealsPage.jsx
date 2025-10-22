import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from "@/components/ui/use-toast";
import { Check, X, MessageSquare as MessageSquareWarning, RefreshCw } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose, DialogTrigger } from '@/components/ui/dialog';

const initialAppeals = [
    { id: 1, studentName: 'Omar Hassan', examName: 'Quiz 2 - Data Structures', originalGrade: '45/100', studentReason: 'I believe there was an error in grading question 5. My logic was correct, but the automated grading system may have missed the specific implementation I used.', lecturerComment: 'After manual review, the student\'s logic for question 5 is indeed valid, though unconventional. I recommend adjusting the grade.', suggestedGrade: '55/100' },
];

const lecturers = [
    { id: 'lec1', name: 'Dr. Fatima Ali' },
    { id: 'lec2', name: 'Dr. John Doe' },
];

const FinalizeAppealsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();
    const [appeals, setAppeals] = useState(initialAppeals);

    const handleFinalDecision = (appealId, isApproved) => {
        setAppeals(appeals.filter(a => a.id !== appealId));
        toast({
            title: t('finalDecisionMade'),
            description: `The appeal for ${appeals.find(a => a.id === appealId).studentName} has been ${isApproved ? 'approved' : 'rejected'}.`,
        });
    };
    
    const handleReassign = (appealId, lecturerName) => {
        setAppeals(appeals.filter(a => a.id !== appealId));
        toast({
            title: "Appeal Reassigned",
            description: `Appeal has been reassigned to ${lecturerName} for a second opinion.`
        });
    }

    return (
        <>
            <Helmet>
                <title>{t('finalizeAppeals')}</title>
            </Helmet>
            <SuperAdminLayout pageTitle={t('finalizeAppeals')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-xl text-white">{t('finalizeAppeals')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {appeals.length > 0 ? (
                                <Accordion type="single" collapsible className="w-full">
                                    {appeals.map(appeal => (
                                        <AccordionItem value={`item-${appeal.id}`} key={appeal.id}>
                                            <AccordionTrigger className="hover:no-underline">
                                                <div className="flex justify-between items-center w-full"><div className="flex items-center gap-4 text-start"><MessageSquareWarning className="h-5 w-5 text-orange-400" /><div><p className="font-semibold text-white">{appeal.examName}</p><p className="text-sm text-muted-foreground">{t('submittedBy')}: {appeal.studentName}</p></div></div></div>
                                            </AccordionTrigger>
                                            <AccordionContent className="p-4 bg-background/50 rounded-b-md space-y-4">
                                                <div className="p-3 bg-background/50 rounded-lg"><p className="text-sm font-semibold text-muted-foreground">{t('originalGrade')}: <span className="text-white">{appeal.originalGrade}</span></p>{appeal.suggestedGrade && <p className="text-sm font-semibold text-muted-foreground">{t('suggestedGrade')}: <span className="text-accent">{appeal.suggestedGrade}</span></p>}</div>
                                                <div><p className="text-muted-foreground mb-1 text-sm">{t('studentReason')}:</p><p className="text-white italic text-sm p-3 bg-background/50 rounded-lg">"{appeal.studentReason}"</p></div>
                                                <div><p className="text-muted-foreground mb-1 text-sm">{t('lecturerResponse')}:</p><p className="text-white italic text-sm p-3 bg-background/50 rounded-lg">"{appeal.lecturerComment}"</p></div>
                                                <div className="flex justify-end gap-2 pt-4 flex-wrap">
                                                    <Dialog>
                                                        <DialogTrigger asChild><Button variant="outline"><RefreshCw className="mr-2 h-4 w-4" /> {t('reassign')}</Button></DialogTrigger>
                                                        <DialogContent className="sm:max-w-md bg-card border-border/30 text-white">
                                                            <DialogHeader><DialogTitle>{t('reassign')}</DialogTitle></DialogHeader>
                                                            <div className="py-4">
                                                                <Select onValueChange={(value) => handleReassign(appeal.id, value)}>
                                                                    <SelectTrigger><SelectValue placeholder="Select a lecturer" /></SelectTrigger>
                                                                    <SelectContent>{lecturers.map(lec => <SelectItem key={lec.id} value={lec.name}>{lec.name}</SelectItem>)}</SelectContent>
                                                                </Select>
                                                            </div>
                                                            <DialogFooter><DialogClose asChild><Button type="button" variant="secondary">{t('cancel')}</Button></DialogClose></DialogFooter>
                                                        </DialogContent>
                                                    </Dialog>
                                                    <Button variant="destructive" onClick={() => handleFinalDecision(appeal.id, false)}><X className="mr-2 h-4 w-4" /> {t('upholdOriginalGrade')}</Button>
                                                    <Button variant="default" className="bg-green-600 hover:bg-green-700" onClick={() => handleFinalDecision(appeal.id, true)}><Check className="mr-2 h-4 w-4" /> {t('approveGradeChange')}</Button>
                                                </div>
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            ) : (
                                <div className="text-center py-12 text-muted-foreground"><MessageSquareWarning className="mx-auto h-12 w-12 mb-4" /><h3 className="text-lg font-semibold text-white">{t('noAppeals')}</h3></div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </SuperAdminLayout>
        </>
    );
};

export default FinalizeAppealsPage;