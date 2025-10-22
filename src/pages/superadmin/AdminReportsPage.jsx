import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckCircle, Clock, Star } from 'lucide-react';

const examReportData = [
  { name: 'Math', success: 85, fail: 15 },
  { name: 'Physics', success: 70, fail: 30 },
  { name: 'History', success: 92, fail: 8 },
];

const assignmentReportData = [
  { name: 'Week 1', submitted: 95, pending: 5 },
  { name: 'Week 2', submitted: 88, pending: 12 },
  { name: 'Week 3', submitted: 91, pending: 9 },
];

const lecturerRatings = [
    { name: 'Dr. Ali', rating: 4.8 },
    { name: 'Dr. Fatima', rating: 4.5 },
    { name: 'Dr. Omar', rating: 4.9 },
]

const AdminReportsPage = () => {
    const { t } = useI18n();

    return (
        <>
            <Helmet><title>{t('reports')}</title></Helmet>
            <SuperAdminLayout pageTitle={t('reports')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-8">
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader><CardTitle className="text-white flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-400" /> Exam Success Rates</CardTitle></CardHeader>
                        <CardContent><div style={{ width: '100%', height: 300 }}><ResponsiveContainer><BarChart data={examReportData}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border)/0.3)" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" /><YAxis stroke="hsl(var(--muted-foreground))" /><Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} /><Bar dataKey="success" stackId="a" fill="#22c55e" name="Success %" /><Bar dataKey="fail" stackId="a" fill="#ef4444" name="Fail %" /></BarChart></ResponsiveContainer></div></CardContent>
                    </Card>

                    <Card className="bg-card/80 border-border/20">
                        <CardHeader><CardTitle className="text-white flex items-center gap-2"><Clock className="h-5 w-5 text-yellow-400" /> Assignment Submission Rates</CardTitle></CardHeader>
                        <CardContent><div style={{ width: '100%', height: 300 }}><ResponsiveContainer><BarChart data={assignmentReportData}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border)/0.3)" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" /><YAxis stroke="hsl(var(--muted-foreground))" /><Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} /><Bar dataKey="submitted" stackId="a" fill="#3b82f6" name="Submitted %" /><Bar dataKey="pending" stackId="a" fill="#f97316" name="Pending %" /></BarChart></ResponsiveContainer></div></CardContent>
                    </Card>

                    <Card className="bg-card/80 border-border/20">
                        <CardHeader><CardTitle className="text-white flex items-center gap-2"><Star className="h-5 w-5 text-accent" /> Lecturer Average Ratings</CardTitle></CardHeader>
                        <CardContent><div style={{ width: '100%', height: 300 }}><ResponsiveContainer><BarChart data={lecturerRatings}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border)/0.3)" /><XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" /><YAxis domain={[0, 5]} stroke="hsl(var(--muted-foreground))" /><Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }} /><Bar dataKey="rating" fill="#f59e0b" name="Rating" /></BarChart></ResponsiveContainer></div></CardContent>
                    </Card>
                </motion.div>
            </SuperAdminLayout>
        </>
    );
};

export default AdminReportsPage;