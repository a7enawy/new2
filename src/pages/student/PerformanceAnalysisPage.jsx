import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import StudentLayout from '@/components/Layout/StudentLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, BookOpen } from 'lucide-react';

const scoreData = [
  { name: 'Exam 1', score: 65 },
  { name: 'Exam 2', score: 72 },
  { name: 'Exam 3', score: 70 },
  { name: 'Exam 4', score: 85 },
  { name: 'Exam 5', score: 88 },
];

const subjectData = [
    { subject: 'Math', score: 85 },
    { subject: 'Physics', score: 70 },
    { subject: 'Chemistry', score: 78 },
    { subject: 'History', score: 92 },
];

const PerformanceAnalysisPage = () => {
    const { t } = useI18n();

    return (
        <>
            <Helmet>
                <title>{t('performanceAnalysis')}</title>
            </Helmet>
            <StudentLayout pageTitle={t('performanceAnalysis')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-8">
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-white">Score Progression</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div style={{ width: '100%', height: 300 }}>
                                <ResponsiveContainer>
                                    <AreaChart data={scoreData}>
                                        <defs>
                                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border)/0.3)" />
                                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                                        <YAxis stroke="hsl(var(--muted-foreground))" />
                                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}/>
                                        <Area type="monotone" dataKey="score" stroke="#8884d8" fillOpacity={1} fill="url(#colorScore)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-white">Strengths & Weaknesses</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-4 bg-green-500/10 rounded-lg">
                                <h3 className="flex items-center gap-2 font-semibold text-green-400"><TrendingUp className="h-5 w-5" /> Strengths</h3>
                                <p className="mt-2 text-white">History (Avg: 92%)</p>
                                <p className="text-muted-foreground text-sm">Excellent performance in humanities.</p>
                            </div>
                            <div className="p-4 bg-red-500/10 rounded-lg">
                                <h3 className="flex items-center gap-2 font-semibold text-red-400"><TrendingDown className="h-5 w-5" /> Areas for Improvement</h3>
                                <p className="mt-2 text-white">Physics (Avg: 70%)</p>
                                <p className="text-muted-foreground text-sm">Focus more on core physics concepts.</p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </StudentLayout>
        </>
    );
};

export default PerformanceAnalysisPage;