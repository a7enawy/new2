import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LecturerLayout from '@/components/Layout/LecturerLayout';
import { Star, BookOpen, Users, CheckCircle, XCircle } from 'lucide-react';

const lecturerData = {
    fullName: 'Dr. Ahmed Kamal',
    email: 'ahmed.kamal@cambridge.edu',
    specialization: 'Computer Science',
    assignedSubjects: ['Data Structures', 'Algorithms', 'Artificial Intelligence'],
    examsCreated: 42,
    rating: 4.8,
    accountStatus: 'Active',
    avatar: 'https://images.unsplash.com/photo-1580894732444-84cf4b98cd86?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
};

const RatingStars = ({ rating }) => {
    const totalStars = 5;
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center gap-1">
            {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
            {halfStar && <Star key="half" className="h-5 w-5 text-yellow-400" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }} />}
            {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} className="h-5 w-5 text-gray-500" />)}
            <span className="ml-2 text-white font-bold">{rating.toFixed(1)}</span>
        </div>
    );
};

const LecturerProfilePage = () => {
    const { t } = useI18n();
    const profile = lecturerData;
    const isSuspended = profile.accountStatus === 'Suspended';

    return (
        <>
            <Helmet>
                <title>{t('lecturerProfilePageTitle')}</title>
            </Helmet>
            <LecturerLayout pageTitle={t('lecturerProfilePageTitle')}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                >
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader className="flex flex-col sm:flex-row items-center gap-6 p-6">
                            <img src={profile.avatar} alt={profile.fullName} className="w-28 h-28 rounded-full object-cover border-4 border-primary" />
                            <div className="flex-1 text-center sm:text-left">
                                <div className="flex items-center justify-center sm:justify-start gap-3">
                                    <h2 className="text-2xl font-bold text-white">{profile.fullName}</h2>
                                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${isSuspended ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                        {isSuspended ? t('suspended') : t('active')}
                                    </span>
                                </div>
                                <p className="text-muted-foreground">{profile.email}</p>
                                <p className="text-sm text-accent mt-1">{profile.specialization}</p>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                                <BookOpen className="h-6 w-6 text-blue-400" />
                                <div>
                                    <p className="text-sm text-muted-foreground">{t('examsCreated')}</p>
                                    <p className="text-2xl font-bold text-white">{profile.examsCreated}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                                <Users className="h-6 w-6 text-purple-400" />
                                <div>
                                    <p className="text-sm text-muted-foreground">{t('assignedSubjects')}</p>
                                    <p className="text-2xl font-bold text-white">{profile.assignedSubjects.length}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-background/50 rounded-lg">
                                <Star className="h-6 w-6 text-yellow-400" />
                                <div>
                                    <p className="text-sm text-muted-foreground">{t('lecturerRating')}</p>
                                    <RatingStars rating={profile.rating} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-xl text-white">{t('assignedSubjects')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-3">
                                {profile.assignedSubjects.map(subject => (
                                    <span key={subject} className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                        {subject}
                                    </span>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </LecturerLayout>
        </>
    );
};

export default LecturerProfilePage;