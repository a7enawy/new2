import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
    import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
    import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
    import { DollarSign, Users, CreditCard } from 'lucide-react';

    const paymentsData = [
      { id: 'txn_1', user: 'Yousef Ahmed', type: 'Tuition', amount: 2500, date: '2025-09-15', status: 'Paid' },
      { id: 'txn_2', user: 'Layla Hassan', type: 'Subscription', amount: 45, date: '2025-09-14', status: 'Paid' },
      { id: 'txn_3', user: 'Omar Khaled', type: 'Exam Fee', amount: 50, date: '2025-09-12', status: 'Paid' },
      { id: 'txn_4', user: 'Noura Salim', type: 'Tuition', amount: 2500, date: '2025-09-11', status: 'Paid' },
      { id: 'txn_5', user: 'Ali Majid', type: 'Subscription', amount: 15, date: '2025-09-10', status: 'Failed' },
    ];

    const PlatformPaymentsPage = () => {
        const { t } = useI18n();
        const totalRevenue = paymentsData.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);
        const totalSubscriptions = paymentsData.filter(p => p.type === 'Subscription' && p.status === 'Paid').length;
        const totalTuition = paymentsData.filter(p => p.type === 'Tuition' && p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);

        return (
            <>
                <Helmet>
                    <title>{t('platformPayments')}</title>
                    <meta name="description" content={t('platformPayments')} />
                </Helmet>
                <SuperAdminLayout pageTitle={t('platformPayments')}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6"
                    >
                        <div className="grid gap-4 md:grid-cols-3">
                            <Card className="bg-card/80 border-border/20">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{t('revenue')}</CardTitle>
                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold text-white">{totalRevenue.toFixed(2)} {t('currency')}</div>
                                </CardContent>
                            </Card>
                            <Card className="bg-card/80 border-border/20">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{t('subscriptions')}</CardTitle>
                                    <Users className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold text-white">{totalSubscriptions}</div>
                                </CardContent>
                            </Card>
                            <Card className="bg-card/80 border-border/20">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium text-muted-foreground">{t('Tuition Fees')}</CardTitle>
                                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold text-white">{totalTuition.toFixed(2)} {t('currency')}</div>
                                </CardContent>
                            </Card>
                        </div>
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader>
                                <CardTitle className="text-white">{t('transactionHistory')}</CardTitle>
                                <CardDescription>{t('All financial transactions on the platform')}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>{t('transactionId')}</TableHead>
                                            <TableHead>{t('paidBy')}</TableHead>
                                            <TableHead>{t('item')}</TableHead>
                                            <TableHead>{t('date')}</TableHead>
                                            <TableHead className="text-right">{t('amount')}</TableHead>
                                            <TableHead>{t('status')}</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {paymentsData.map((payment) => (
                                            <TableRow key={payment.id}>
                                                <TableCell className="font-medium">{payment.id}</TableCell>
                                                <TableCell>{payment.user}</TableCell>
                                                <TableCell>{payment.type}</TableCell>
                                                <TableCell>{payment.date}</TableCell>
                                                <TableCell className="text-right">{payment.amount.toFixed(2)} {t('currency')}</TableCell>
                                                <TableCell>
                                                    <span className={`px-2 py-1 text-xs rounded-full ${payment.status === 'Paid' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>{t(payment.status)}</span>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </motion.div>
                </SuperAdminLayout>
            </>
        );
    };

    export default PlatformPaymentsPage;