import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { useI18n } from '@/context/I18nContext';
import StudentLayout from '@/components/Layout/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, X, MessageSquare as MessageSquareWarning, Star } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/components/ui/use-toast";

const initialResultsData = {
    1: { subject: 'Calculus II', lecturer: 'Dr. Fatima Ali', date: 'Oct 15, 2025', grade: 88, maxGrade: 100, correct: 22, incorrect: 3, appealStatus: null, rating: 0 },
    2: { subject: 'Introduction to Psychology', lecturer: 'Dr. John Doe', date: 'Oct 12, 2025', grade: 92, maxGrade: 100, correct: 23, incorrect: 2, appealStatus: 'approved', rating: 5 },
    3: { subject: 'Data Structures', lecturer: 'Dr. Ahmed Kamal', date: 'Sep 28, 2025', grade: 45, maxGrade: 100, correct: 9, incorrect: 11, appealStatus: 'pending_lecturer', rating: 0 },
    4: { subject: 'Linear Algebra', lecturer: 'Dr. Fatima Ali', date: 'Sep 20, 2025', grade: 78, maxGrade: 100, correct: 19, incorrect: 6, appealStatus: null, rating: 4 },
};

const RatingStars = ({ rating, setRating, interactive = true }) => {
    return (
        <div className="flex items-center gap-1">
            {[...Array(5)].map((_, index) => (
                <Star
                    key={index}
                    className={`h-6 w-6 ${interactive ? 'cursor-pointer' : ''} ${index < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'}`}
                    onClick={() => interactive && setRating(index + 1)}
                />
            ))}
        </div>
    );
};

const ResultDetailsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();
    const { resultId } = useParams();
    const [result, setResult] = useState(initialResultsData[resultId] || initialResultsData[1]);
    const [isAppealDialogOpen, setIsAppealDialogOpen] = useState(false);
    const [appealReason, setAppealReason] = useState('');
    const [isRatingDialogOpen, setIsRatingDialogOpen] = useState(false);
    const [currentRating, setCurrentRating] = useState(result.rating || 0);
    const [ratingComments, setRatingComments] = useState('');

    const gradePercentage = (result.grade / result.maxGrade) * 100;
    
    const handleSubmitAppeal = () => {
        if (appealReason.trim().length < 10) {
            toast({ variant: 'destructive', title: 'Reason too short', description: 'Please provide a more detailed reason for your appeal.' });
            return;
        }
        setResult(prev => ({ ...prev, appealStatus: 'pending_lecturer' }));
        toast({ title: t('appealSubmissionSuccess'), description: t('appealSubmissionDesc') });
        setIsAppealDialogOpen(false);
        setAppealReason('');
    };
    
    const handleSubmitRating = () => {
        if (currentRating === 0) {
            toast({ variant: 'destructive', title: "Rating required", description: "Please select at least one star." });
            return;
        }
        setResult(prev => ({ ...prev, rating: currentRating }));
        toast({ title: t('ratingSubmitted') });
        setIsRatingDialogOpen(false);
    };

    const AppealStatusBadge = ({ status }) => {
        if (!status) return null;
        const statusMap = {
            pending_lecturer: { text: t('appealPendingLecturer'), color: 'bg-yellow-500/20 text-yellow-400' },
            pending_admin: { text: t('appealPendingAdmin'), color: 'bg-orange-500/20 text-orange-400' },
            approved: { text: t('appealApproved'), color: 'bg-green-500/20 text-green-400' },
            rejected: { text: t('appealRejected'), color: 'bg-red-500/20 text-red-400' },
        };
        const currentStatus = statusMap[status];
        return <div className={`rounded-full px-3 py-1 text-xs font-medium inline-block ${currentStatus.color}`}>{currentStatus.text}</div>;
    };

    return (
        <>
            <Helmet>
                <title>{t('resultDetailsTitle')}: {result.subject}</title>
            </Helmet>
            <StudentLayout pageTitle={t('resultDetailsTitle')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <div className="flex justify-between items-center mb-6">
                        <Button asChild variant="outline"><Link to="/student/results"><ArrowLeft className="mr-2 h-4 w-4" />{t('backToLogin')}</Link></Button>
                        {result.appealStatus && <AppealStatusBadge status={result.appealStatus} />}
                    </div>

                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-2xl text-white">{result.subject}</CardTitle>
                            <CardDescription>{result.date}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex flex-col sm:flex-row justify-around items-center text-center gap-6 p-6 bg-background/50 rounded-lg">
                                <div><p className="text-muted-foreground text-sm">{t('score')}</p><p className="text-4xl font-bold text-white">{result.grade}<span className="text-lg text-muted-foreground">/{result.maxGrade}</span></p></div>
                                <div><p className="text-muted-foreground text-sm">{t('grade')}</p><p className={`text-4xl font-bold ${gradePercentage >= 50 ? 'text-green-400' : 'text-red-400'}`}>{gradePercentage.toFixed(1)}%</p></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Card className="bg-background/50 border-border/20 p-4"><div className="flex items-center gap-4"><div className="p-3 bg-green-500/10 rounded-lg"><Check className="h-6 w-6 text-green-500" /></div><div><p className="text-muted-foreground">{t('correctAnswers')}</p><p className="text-2xl font-bold text-white">{result.correct}</p></div></div></Card>
                                <Card className="bg-background/50 border-border/20 p-4"><div className="flex items-center gap-4"><div className="p-3 bg-red-500/10 rounded-lg"><X className="h-6 w-6 text-red-500" /></div><div><p className="text-muted-foreground">{t('incorrectAnswers')}</p><p className="text-2xl font-bold text-white">{result.incorrect}</p></div></div></Card>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-center gap-4 pt-4">
                            {result.appealStatus === null && <Button onClick={() => setIsAppealDialogOpen(true)}><MessageSquareWarning className="mr-2 h-4 w-4" /> {t('appealResult')}</Button>}
                            <Button variant="outline" onClick={() => setIsRatingDialogOpen(true)}><Star className="mr-2 h-4 w-4" /> {result.rating > 0 ? `${t('rating')}: ${result.rating}/5` : t('rateLecturer')}</Button>
                        </CardFooter>
                    </Card>
                </motion.div>
            </StudentLayout>

            <Dialog open={isAppealDialogOpen} onOpenChange={setIsAppealDialogOpen}>
                <DialogContent className="sm:max-w-md bg-card border-border/30 text-white"><DialogHeader><DialogTitle>{t('appealResult')}</DialogTitle><DialogDescription>{t('appealReasonPlaceholder')}</DialogDescription></DialogHeader><div className="py-4"><Label htmlFor="appealReason" className="sr-only">{t('appealReason')}</Label><Textarea id="appealReason" value={appealReason} onChange={(e) => setAppealReason(e.target.value)} placeholder={t('appealReasonPlaceholder')} className="bg-background/50 min-h-[120px] focus-visible:ring-primary/50" /></div><DialogFooter><DialogClose asChild><Button type="button" variant="secondary">{t('cancel')}</Button></DialogClose><Button onClick={handleSubmitAppeal}>{t('submitAppeal')}</Button></DialogFooter></DialogContent>
            </Dialog>
            
            <Dialog open={isRatingDialogOpen} onOpenChange={setIsRatingDialogOpen}>
                <DialogContent className="sm:max-w-md bg-card border-border/30 text-white"><DialogHeader><DialogTitle>{t('rateLecturer')}: {result.lecturer}</DialogTitle><DialogDescription>Your feedback helps improve our educational quality.</DialogDescription></DialogHeader><div className="py-4 space-y-4"><div className="flex justify-center"><RatingStars rating={currentRating} setRating={setCurrentRating} /></div><div><Label htmlFor="ratingComments">{t('comments')}</Label><Textarea id="ratingComments" value={ratingComments} onChange={(e) => setRatingComments(e.target.value)} placeholder="Provide additional feedback..." className="bg-background/50 mt-2 min-h-[100px] focus-visible:ring-primary/50" /></div></div><DialogFooter><DialogClose asChild><Button type="button" variant="secondary">{t('cancel')}</Button></DialogClose><Button onClick={handleSubmitRating}>{t('submitRating')}</Button></DialogFooter></DialogContent>
            </Dialog>
        </>
    );
};

export default ResultDetailsPage;