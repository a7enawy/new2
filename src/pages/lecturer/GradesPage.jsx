import React, { useState } from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
    import { BookMarked, Award } from 'lucide-react';
    import LecturerLayout from '@/components/Layout/LecturerLayout';
    import { useToast } from "@/components/ui/use-toast";
    import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';

    const initialGradesData = [
        { id: 1, studentName: 'Ahmed Ali', examName: 'Midterm Exam - Calculus I', score: '85/100', status: 'Passed' },
        { id: 2, studentName: 'Fatima Zahra', examName: 'Final Exam - Modern Physics', score: '72/100', status: 'Passed' },
        { id: 3, studentName: 'Omar Hassan', examName: 'Quiz 2 - Data Structures', score: '40/100', status: 'Failed' },
        { id: 4, studentName: 'Sara Khan', examName: 'Midterm Exam - Calculus I', score: '92/100', status: 'Passed' },
    ];

    const GradesPage = () => {
        const { t } = useI18n();
        const { toast } = useToast();
        const [gradesData, setGradesData] = useState(initialGradesData);
        const [isDialogOpen, setIsDialogOpen] = useState(false);
        const [selectedGrade, setSelectedGrade] = useState(null);
        const [newScore, setNewScore] = useState('');

        const handlePublish = () => {
            toast({
                title: t('gradesPublished'),
                description: t('gradesPublishedDesc'),
            });
        };

        const handleOpenEditDialog = (grade) => {
            setSelectedGrade(grade);
            setNewScore(grade.score);
            setIsDialogOpen(true);
        };

        const handleSaveChanges = () => {
            if (!selectedGrade) return;

            // Simple validation for score format (e.g., "88/100")
            const scoreParts = newScore.split('/');
            const scoreValue = parseInt(scoreParts[0], 10);
            const scoreTotal = parseInt(scoreParts[1], 10) || 100;
            
            if (scoreParts.length !== 2 || isNaN(scoreValue) || scoreValue < 0 || scoreValue > scoreTotal) {
                 toast({
                    variant: "destructive",
                    title: "Invalid score format",
                    description: "Please use a format like '88/100'.",
                });
                return;
            }

            const newStatus = scoreValue >= 50 ? 'Passed' : 'Failed';

            setGradesData(gradesData.map(g => 
                g.id === selectedGrade.id ? { ...g, score: newScore, status: newStatus } : g
            ));

            toast({
                title: t('gradeUpdateSuccess'),
                description: `${t('editingGradeFor')} ${selectedGrade.studentName} ${t('gradeUpdateDesc')}`,
            });

            setIsDialogOpen(false);
            setSelectedGrade(null);
        };

        return (
            <>
                <Helmet>
                    <title>{t('gradesPageTitle')}</title>
                </Helmet>
                <LecturerLayout pageTitle={t('gradesPageTitle')}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="text-xl text-white">{t('grades')}</CardTitle>
                                <Button onClick={handlePublish}>
                                    <Award className="mr-2 h-4 w-4" /> {t('publishGrades')}
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>{t('studentName')}</TableHead>
                                            <TableHead>{t('examName')}</TableHead>
                                            <TableHead>{t('score')}</TableHead>
                                            <TableHead>{t('gradeStatus')}</TableHead>
                                            <TableHead className="text-right">{t('actions')}</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {gradesData.length > 0 ? gradesData.map((grade) => (
                                            <TableRow key={grade.id}>
                                                <TableCell className="font-medium">{grade.studentName}</TableCell>
                                                <TableCell>{grade.examName}</TableCell>
                                                <TableCell>{grade.score}</TableCell>
                                                <TableCell>
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                        grade.status === 'Passed' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                                    }`}>
                                                        {grade.status === 'Passed' ? t('passed') : t('failed')}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button variant="ghost" size="sm" onClick={() => handleOpenEditDialog(grade)}>
                                                        <BookMarked className="h-4 w-4 mr-1" /> {t('edit')}
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        )) : (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center h-24">
                                                    {t('noGradesFound')}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </motion.div>
                </LecturerLayout>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogContent className="sm:max-w-[425px] bg-card border-border/30 text-white">
                        <DialogHeader>
                            <DialogTitle>{t('editGradeTitle')}</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="studentName" className="text-right text-muted-foreground">
                                    {t('studentName')}
                                </Label>
                                <Input id="studentName" value={selectedGrade?.studentName || ''} disabled className="col-span-3 bg-background/50" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="score" className="text-right text-muted-foreground">
                                    {t('score')}
                                </Label>
                                <Input 
                                    id="score" 
                                    value={newScore} 
                                    onChange={(e) => setNewScore(e.target.value)}
                                    className="col-span-3 bg-background/50 focus-visible:ring-primary/50" 
                                    placeholder={t('newScore')}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" variant="secondary">{t('cancel')}</Button>
                            </DialogClose>
                            <Button type="submit" onClick={handleSaveChanges}>{t('saveChanges')}</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </>
        );
    };

    export default GradesPage;