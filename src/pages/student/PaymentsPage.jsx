import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
    import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
    import StudentLayout from '@/components/Layout/StudentLayout';
    import { Eye, CreditCard } from 'lucide-react';
    import { useToast } from "@/components/ui/use-toast";
    import { useNavigate } from 'react-router-dom';

    const transactions = [
        { id: 'INV-001', date: '2025-09-15', description: 'Fall 2025 Tuition Fees', amount: 2500, status: 'Paid' },
        { id: 'INV-002', date: '2025-09-20', description: 'Library Fine', amount: 25, status: 'Paid' },
        { id: 'INV-003', date: '2025-10-01', description: 'Spring 2026 Registration', amount: 150, status: 'Pending' },
    ];

    const PaymentsPage = () => {
        const { t } = useI18n();
        const { toast } = useToast();
        const navigate = useNavigate();

        const handleMakePayment = () => {
             toast({
                title: t('makePayment'),
                description: t('paymentInProgress'),
            });
        };

        const handleViewInvoice = (invoiceId) => {
            navigate(`/student/invoice/${invoiceId}`);
        };

        const currentBalance = transactions.filter(t => t.status === 'Pending').reduce((sum, t) => sum + t.amount, 0);

        return (
            <>
                <Helmet>
                    <title>{t('paymentsPageTitle')}</title>
                    <meta name="description" content={t('paymentsPageTitle')} />
                </Helmet>
                <StudentLayout pageTitle={t('paymentsPageTitle')}>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6"
                    >
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{t('currentBalance')}</CardTitle>
                                <CreditCard className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-white">{currentBalance.toFixed(2)} {t('currency')}</div>
                                <p className="text-xs text-muted-foreground">+2.1% from last month</p>
                                <Button className="mt-4" onClick={handleMakePayment}>{t('makePayment')}</Button>
                            </CardContent>
                        </Card>

                        <Card className="bg-card/80 border-border/20">
                            <CardHeader>
                                <CardTitle className="text-white">{t('transactionHistory')}</CardTitle>
                                <CardDescription>{t('View your past payments and invoices.')}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {transactions.length > 0 ? (
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>{t('invoiceId')}</TableHead>
                                                <TableHead>{t('date')}</TableHead>
                                                <TableHead>{t('item')}</TableHead>
                                                <TableHead className="text-right">{t('amount')}</TableHead>
                                                <TableHead>{t('status')}</TableHead>
                                                <TableHead className="text-right">{t('actions')}</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {transactions.map((transaction) => (
                                                <TableRow key={transaction.id}>
                                                    <TableCell className="font-medium">{transaction.id}</TableCell>
                                                    <TableCell>{transaction.date}</TableCell>
                                                    <TableCell>{transaction.description}</TableCell>
                                                    <TableCell className="text-right">{transaction.amount.toFixed(2)} {t('currency')}</TableCell>
                                                    <TableCell>
                                                        <span className={`px-2 py-1 text-xs rounded-full ${transaction.status === 'Paid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{t(transaction.status)}</span>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="ghost" size="icon" onClick={() => handleViewInvoice(transaction.id)}>
                                                            <Eye className="h-4 w-4 text-muted-foreground" />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                ) : (
                                    <div className="text-center py-10 text-muted-foreground">
                                        <p>{t('noTransactions')}</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </motion.div>
                </StudentLayout>
            </>
        );
    };

    export default PaymentsPage;