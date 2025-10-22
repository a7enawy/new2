import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/context/AuthContext';
import { ShieldCheck, Clock, List, Smartphone, Monitor, Tablet } from 'lucide-react';

const loginHistory = [
    { id: 1, date: '2025-10-22 09:05 AM', ip: '192.168.1.10', device: 'Desktop' },
    { id: 2, date: '2025-10-21 03:30 PM', ip: '10.0.0.5', device: 'Mobile' },
    { id: 3, date: '2025-10-20 11:00 AM', ip: '172.16.0.12', device: 'Tablet' },
];

const activityLog = [
    { id: 1, date: '2025-10-22 09:15 AM', action: 'Approved external exam "Finals Prep Quiz"' },
    { id: 2, date: '2025-10-22 09:10 AM', action: 'Updated payment settings for Stripe' },
    { id: 3, date: '2025-10-21 04:00 PM', action: 'Added new lecturer: Dr. Fatima Zahra' },
];

const DeviceIcon = ({ device }) => {
    switch (device) {
        case 'Desktop': return <Monitor className="h-5 w-5 text-muted-foreground" />;
        case 'Mobile': return <Smartphone className="h-5 w-5 text-muted-foreground" />;
        case 'Tablet': return <Tablet className="h-5 w-5 text-muted-foreground" />;
        default: return <Monitor className="h-5 w-5 text-muted-foreground" />;
    }
};

const SuperAdminProfilePage = () => {
    const { t } = useI18n();
    const { user } = useAuth();

    return (
        <>
            <Helmet>
                <title>{t('adminProfile')}</title>
            </Helmet>
            <SuperAdminLayout pageTitle={t('adminProfile')}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8"
                >
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader className="flex flex-col sm:flex-row items-center gap-6 p-6">
                            <div className="p-4 bg-primary/10 rounded-full">
                                <ShieldCheck className="h-16 w-16 text-primary" />
                            </div>
                            <div className="flex-1 text-center sm:text-left">
                                <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
                                <p className="text-muted-foreground">{user?.email || 'admin@cambridge.edu'}</p>
                                <p className="text-sm text-accent mt-1">{t('roleSuperAdmin')}</p>
                            </div>
                        </CardHeader>
                    </Card>

                    <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-xl text-white"><ShieldCheck className="h-5 w-5" />{t('securitySettings')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                                <Label htmlFor="two-factor" className="text-white">{t('enable2FA')}</Label>
                                <Switch id="two-factor" />
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-xl text-white"><Clock className="h-5 w-5" />{t('loginHistory')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>{t('date')}</TableHead>
                                            <TableHead>{t('ipAddress')}</TableHead>
                                            <TableHead>{t('device')}</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {loginHistory.map(log => (
                                            <TableRow key={log.id}>
                                                <TableCell className="text-sm">{log.date}</TableCell>
                                                <TableCell className="font-mono text-xs">{log.ip}</TableCell>
                                                <TableCell><DeviceIcon device={log.device} /></TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        <Card className="bg-card/80 border-border/20">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-xl text-white"><List className="h-5 w-5" />{t('activityLog')}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {activityLog.map(log => (
                                        <div key={log.id} className="flex gap-3">
                                            <div className="text-xs text-muted-foreground min-w-max">{log.date}</div>
                                            <div className="text-sm text-white">{log.action}</div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </motion.div>
            </SuperAdminLayout>
        </>
    );
};

export default SuperAdminProfilePage;