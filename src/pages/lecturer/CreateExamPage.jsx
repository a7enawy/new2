import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import LecturerLayout from '@/components/Layout/LecturerLayout';
import { useToast } from "@/components/ui/use-toast";
import { Plus, Trash2, ArrowLeft, Image as ImageIcon, Mic, Upload } from 'lucide-react';

const QuestionCard = ({ question, updateQuestion, removeQuestion, index, t }) => {
    const handleOptionChange = (optIndex, value) => {
        const newOptions = [...question.options];
        newOptions[optIndex] = value;
        updateQuestion(index, { ...question, options: newOptions });
    };

    const addOption = () => {
        const newOptions = [...(question.options || []), ''];
        updateQuestion(index, { ...question, options: newOptions });
    };

    return (
        <Card className="bg-background/40 border-border/20">
            <CardHeader className="flex-row items-center justify-between">
                <CardTitle className="text-lg text-white">#{index + 1} {t('question')}</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => removeQuestion(index)}><Trash2 className="h-5 w-5 text-red-500" /></Button>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label>{t('question')}</Label>
                    <Input value={question.text} onChange={e => updateQuestion(index, { ...question, text: e.target.value })} />
                </div>
                <div className="space-y-2">
                    <Label>{t('questionType')}</Label>
                    <Select value={question.type} onValueChange={type => updateQuestion(index, { ...question, type, options: [''] })}>
                        <SelectTrigger><SelectValue placeholder={t('questionType')} /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="multipleChoice">{t('multipleChoice')}</SelectItem>
                            <SelectItem value="essay">{t('essay')}</SelectItem>
                            <SelectItem value="trueFalse">{t('trueFalse')}</SelectItem>
                            <SelectItem value="audioQuestion">{t('audioQuestion')}</SelectItem>
                            <SelectItem value="fileUpload">{t('fileUpload')}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                {question.type === 'multipleChoice' && (
                    <div className="space-y-2 mt-4">
                        {question.options.map((option, optIndex) => (
                            <div key={optIndex} className="flex items-center gap-2">
                                <Input value={option} onChange={(e) => handleOptionChange(optIndex, e.target.value)} placeholder={`${t('option')} ${optIndex + 1}`} />
                                <Button variant="ghost" size="icon" onClick={() => updateQuestion(index, {...question, options: question.options.filter((_, i) => i !== optIndex)})}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                            </div>
                        ))}
                        <Button variant="outline" size="sm" onClick={addOption}><Plus className="h-4 w-4 mr-2" />{t('addOption')}</Button>
                    </div>
                )}
                <div className="flex gap-2">
                    <Button variant="outline" size="sm"><ImageIcon className="h-4 w-4 mr-2" />{t('addImage')}</Button>
                    {question.type === 'audioQuestion' && <Button variant="outline" size="sm"><Mic className="h-4 w-4 mr-2" />{t('uploadAudio')}</Button>}
                </div>
            </CardContent>
        </Card>
    );
};

const CreateExamPage = () => {
    const { t } = useI18n();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState([]);

    const addQuestion = () => setQuestions([...questions, { text: '', type: 'multipleChoice', options: [''], imageUrl: '' }]);
    const updateQuestion = (index, updatedQ) => setQuestions(questions.map((q, i) => i === index ? updatedQ : q));
    const removeQuestion = (index) => setQuestions(questions.filter((_, i) => i !== index));

    const handleSubmit = (isDraft) => {
        toast({ title: isDraft ? t('examSaved') : t('examPublished') });
        navigate('/lecturer/manage-content');
    };

    return (
        <>
            <Helmet><title>{t('createExamTitle')}</title></Helmet>
            <LecturerLayout pageTitle={t('createExamTitle')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
                    <Button asChild variant="outline"><Link to="/lecturer/manage-content"><ArrowLeft className="mr-2 h-4 w-4" />Back to Content Management</Link></Button>
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader><div className="space-y-2"><Label htmlFor="exam-title" className="text-xl">{t('examTitle')}</Label><Input id="exam-title" value={title} onChange={e => setTitle(e.target.value)} placeholder={t('examTitle')} className="text-2xl h-12" /></div></CardHeader>
                        <CardContent className="space-y-6">
                            {questions.map((q, i) => <QuestionCard key={i} index={i} question={q} updateQuestion={updateQuestion} removeQuestion={removeQuestion} t={t} />)}
                            <Button variant="outline" className="w-full" onClick={addQuestion}><Plus className="h-4 w-4 mr-2" />{t('addQuestion')}</Button>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Button variant="secondary" onClick={() => handleSubmit(true)}>{t('saveDraft')}</Button>
                            <Button onClick={() => handleSubmit(false)}>{t('publish')}</Button>
                        </CardFooter>
                    </Card>
                </motion.div>
            </LecturerLayout>
        </>
    );
};

export default CreateExamPage;