import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import StudentLayout from '@/components/Layout/StudentLayout';
import { BookCheck, Award, Sigma, UserCheck, ShieldX } from 'lucide-react';

const studentData = {
    fullName: 'Yousef Ahmed',
    email: 'yousef.ahmed@example.com',
    studentId: 'S123456789',
    academicLevel: 'Level 3',
    examsPassed: 12,
    certificatesObtained: 5,
    totalScore: 1050,
    accountStatus: 'Active',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
};

const StatCard = ({ icon, label, value, color }) => (
    <Card className="bg-background/50 border-border/20 p-4">
        <div className="flex items-center gap-4">
            <div className={`p-3 bg-${color}-500/10 rounded-lg`}>{icon}</div>
            <div>
                <p className="text-muted-foreground text-sm">{label}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
            </div>
        </div>
    </Card>
);

const ProfilePage = () => {
    const { t } = useI18n();
    const profile = studentData;
    const isSuspended = profile.accountStatus === 'Suspended';

    return (
        <>
            <Helmet>
                <title>{t('profilePageTitle')}</title>
            </Helmet>
            <StudentLayout pageTitle={t('profilePageTitle')}>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8"
                >
                    <Card className="bg-card/80 border-border/20 overflow-hidden">
                        <CardHeader className="flex flex-col sm:flex-row items-center gap-6 p-6">
                            <img src={profile.avatar} alt="Student Avatar" className="w-28 h-28 rounded-full border-4 border-primary object-cover" />
                            <div className="flex-1 text-center sm:text-left">
                                <div className="flex items-center justify-center sm:justify-start gap-3">
                                    <h2 className="text-2xl font-bold text-white">{profile.fullName}</h2>
                                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${isSuspended ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                        {isSuspended ? t('suspended') : t('active')}
                                    </span>
                                </div>
                                <p className="text-muted-foreground">{profile.email}</p>
                                <p className="text-sm text-accent mt-1">{t('studentId')}: {profile.studentId}</p>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <StatCard icon={<UserCheck className="h-6 w-6 text-blue-400" />} label={t('academicLevel')} value={profile.academicLevel} color="blue" />
                            <StatCard icon={<BookCheck className="h-6 w-6 text-green-400" />} label={t('examsPassed')} value={profile.examsPassed} color="green" />
                            <StatCard icon={<Award className="h-6 w-6 text-yellow-400" />} label={t('certificatesObtained')} value={profile.certificatesObtained} color="yellow" />
                            <StatCard icon={<Sigma className="h-6 w-6 text-purple-400" />} label={t('totalScore')} value={profile.totalScore} color="purple" />
                        </CardContent>
                    </Card>
                </motion.div>
            </StudentLayout>
        </>
    );
};

export default ProfilePage;