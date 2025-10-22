import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import LecturerLayout from '@/components/Layout/LecturerLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';

const ratings = [
    { id: 1, exam: 'Calculus II Final', rating: 5, comment: 'The exam was challenging but fair. The review session was very helpful!' },
    { id: 2, assignment: 'Data Structures - Assignment 3', rating: 4, comment: 'The instructions could have been a bit clearer, but I learned a lot.' },
    { id: 3, exam: 'Physics Midterm', rating: 5, comment: 'Great exam!' },
];

const RatingStars = ({ rating }) => (
    <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-5 w-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
        ))}
    </div>
);

const MyRatingsPage = () => {
    const { t } = useI18n();
    const averageRating = (ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length).toFixed(1);

    return (
        <>
            <Helmet>
                <title>{t('myRatings')}</title>
            </Helmet>
            <LecturerLayout pageTitle={t('myRatings')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-6">
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-white text-center">Overall Average Rating</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center justify-center">
                            <p className="text-6xl font-bold text-primary">{averageRating}</p>
                            <RatingStars rating={Math.round(averageRating)} />
                            <p className="text-muted-foreground mt-2">Based on {ratings.length} reviews</p>
                        </CardContent>
                    </Card>
                    <div className="space-y-4">
                        {ratings.map(r => (
                            <Card key={r.id} className="bg-card/80 border-border/20">
                                <CardHeader>
                                    <CardTitle className="text-lg text-white">{r.exam || r.assignment}</CardTitle>
                                    <RatingStars rating={r.rating} />
                                </CardHeader>
                                {r.comment && (
                                    <CardContent>
                                        <p className="text-muted-foreground italic">"{r.comment}"</p>
                                    </CardContent>
                                )}
                            </Card>
                        ))}
                    </div>
                </motion.div>
            </LecturerLayout>
        </>
    );
};

export default MyRatingsPage;