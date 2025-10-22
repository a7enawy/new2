import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import LecturerLayout from '@/components/Layout/LecturerLayout';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/components/ui/use-toast";
import { MessageSquare as MessageSquareWarning, Send, User, BookOpen } from 'lucide-react';

const initialAppeals = [
    { id: 1, studentName: 'Omar Hassan', examName: 'Quiz 2 - Data Structures', date: 'Oct 20, 2025', reason: 'I believe there was an error in grading question 5. My logic was correct, but the automated grading system may have missed the specific implementation I used.' },
];

const ResultAppealsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();
    const [appeals, setAppeals] = useState(initialAppeals);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedAppeal, setSelectedAppeal] = useState(null);
    const [lecturerComment, setLecturerComment] = useState('');
    const [suggestedGrade, setSuggestedGrade] = useState('');

    const handleOpenDialog = (appeal) => {
        setSelectedAppeal(appeal);
        setIsDialogOpen(true);
    };

    const handleSubmitToAdmin = () => {
        if (!lecturerComment) {
            toast({
                variant: 'destructive',
                title: 'Comment required',
                description: 'Please provide your comments before submitting to the admin.',
            });
            return;
        }
        
        // Logic to submit the appeal with lecturer's feedback to the admin
        setAppeals(appeals.filter(a => a.id !== selectedAppeal.id));
        
        toast({
            title: t('appealSentToAdmin'),
        });
        
        setIsDialogOpen(false);
        setLecturerComment('');
        setSuggestedGrade('');
    };

    return (
        <>
            <Helmet>
                <title>{t('resultAppeals')}</title>
            </Helmet>
            <LecturerLayout pageTitle={t('resultAppeals')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-xl text-white">{t('resultAppeals')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {appeals.length > 0 ? (
                                <Accordion type="single" collapsible className="w-full">
                                    {appeals.map(appeal => (
                                        <AccordionItem value={`item-${appeal.id}`} key={appeal.id}>
                                            <AccordionTrigger className="hover:no-underline">
                                                <div className="flex justify-between items-center w-full">
                                                    <div className="flex items-center gap-4 text-start">
                                                        <MessageSquareWarning className="h-5 w-5 text-yellow-400" />
                                                        <div>
                                                            <p className="font-semibold text-white">{appeal.examName}</p>
                                                            <p className="text-sm text-muted-foreground">{t('submittedBy')}: {appeal.studentName}</p>
                                                        </div>
                                                    </div>
                                                    <span className="text-sm text-muted-foreground hidden sm:inline">{appeal.date}</span>
                                                </div>
                                            </AccordionTrigger>
                                            <AccordionContent className="p-4 bg-background/50 rounded-b-md">
                                                <p className="text-muted-foreground mb-2">{t('studentReason')}:</p>
                                                <p className="text-white italic mb-4">"{appeal.reason}"</p>
                                                <Button onClick={() => handleOpenDialog(appeal)}>{t('reviewAppeal')}</Button>
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            ) : (
                                <div className="text-center py-12 text-muted-foreground">
                                    <MessageSquareWarning className="mx-auto h-12 w-12 mb-4" />
                                    <h3 className="text-lg font-semibold text-white">{t('noAppeals')}</h3>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </LecturerLayout>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-2xl bg-card border-border/30 text-white">
                    <DialogHeader>
                        <DialogTitle>{t('reviewAppeal')}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="p-4 rounded-lg bg-background/50">
                            <Label className="text-muted-foreground">{t('studentReason')}</Label>
                            <p className="text-white mt-1">{selectedAppeal?.reason}</p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lecturerComment">{t('lecturerComments')}</Label>
                            <Textarea
                                id="lecturerComment"
                                value={lecturerComment}
                                onChange={(e) => setLecturerComment(e.target.value)}
                                placeholder={t('lecturerCommentsPlaceholder')}
                                className="bg-background/50 focus-visible:ring-primary/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="suggestedGrade">{t('suggestedGrade')}</Label>
                            <Input
                                id="suggestedGrade"
                                value={suggestedGrade}
                                onChange={(e) => setSuggestedGrade(e.target.value)}
                                placeholder={t('newScore')}
                                className="bg-background/50 focus-visible:ring-primary/50"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button type="button" variant="secondary">{t('cancel')}</Button>
                        </DialogClose>
                        <Button onClick={handleSubmitToAdmin}>
                            <Send className="mr-2 h-4 w-4" />
                            {t('submitToAdmin')}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default ResultAppealsPage;