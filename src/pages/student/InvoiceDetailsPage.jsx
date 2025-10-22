import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
    import { Table, TableBody, TableCell, TableRow, TableHead, TableHeader } from '@/components/ui/table';
    import StudentLayout from '@/components/Layout/StudentLayout';
    import { useParams, useNavigate } from 'react-router-dom';
    import { ArrowLeft, Printer } from 'lucide-react';

    const InvoiceDetailsPage = () => {
        const { t } = useI18n();
        const { invoiceId } = useParams();
        const navigate = useNavigate();

        const invoice = {
            id: invoiceId,
            date: '2025-09-15',
            dueDate: '2025-10-15',
            billTo: {
                name: 'Yousef Ahmed',
                address: '123 Amman Street, Amman, Jordan',
                email: 'yousef.ahmed@example.com',
            },
            items: [
                { description: 'Fall 2025 Tuition Fees', amount: 2500 },
                { description: 'Registration Fee', amount: 150 },
                { description: 'Technology Fee', amount: 75 },
            ],
            paymentMethod: 'Visa ending in 1234',
        };

        const total = invoice.items.reduce((sum, item) => sum + item.amount, 0);

        return (
            <>
                <Helmet>
                    <title>{`${t('invoiceDetails')} - ${invoice.id}`}</title>
                    <meta name="description" content={`${t('invoiceDetails')} for ${invoice.id}`} />
                </Helmet>
                <StudentLayout pageTitle={`${t('invoice')} ${invoice.id}`}>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                         <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
                            <ArrowLeft className="mr-2 h-4 w-4" /> {t('Back to Payments')}
                        </Button>
                        <Card className="bg-card/80 border-border/20 w-full max-w-4xl mx-auto">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-2xl text-white mb-2">{t('invoice')}</CardTitle>
                                        <p className="text-muted-foreground">{t('invoiceId')}: {invoice.id}</p>
                                        <p className="text-muted-foreground">{t('date')}: {invoice.date}</p>
                                    </div>
                                    <div className="text-right">
                                        <h3 className="font-bold text-lg text-white">Cambridge College</h3>
                                        <p className="text-sm text-muted-foreground">Amman, Jordan</p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-8 mb-8">
                                    <div>
                                        <h4 className="font-semibold text-muted-foreground mb-2">{t('billTo')}</h4>
                                        <p className="text-white">{invoice.billTo.name}</p>
                                        <p className="text-muted-foreground">{invoice.billTo.address}</p>
                                        <p className="text-muted-foreground">{invoice.billTo.email}</p>
                                    </div>
                                    <div className="text-right">
                                        <h4 className="font-semibold text-muted-foreground mb-2">{t('paymentMethod')}</h4>
                                        <p className="text-white">{invoice.paymentMethod}</p>
                                    </div>
                                </div>
                                
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>{t('item')}</TableHead>
                                            <TableHead className="text-right">{t('amount')}</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {invoice.items.map((item, index) => (
                                            <TableRow key={index}>
                                                <TableCell className="font-medium text-white">{item.description}</TableCell>
                                                <TableCell className="text-right text-white">{item.amount.toFixed(2)} {t('currency')}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>

                                <div className="flex justify-end mt-4">
                                    <div className="w-full max-w-xs">
                                        <div className="flex justify-between py-2 border-t border-border/30">
                                            <span className="font-semibold text-muted-foreground">{t('total')}</span>
                                            <span className="font-bold text-lg text-white">{total.toFixed(2)} {t('currency')}</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-end">
                                <Button onClick={() => window.print()}><Printer className="mr-2 h-4 w-4" />{t('Print Invoice')}</Button>
                            </CardFooter>
                        </Card>
                    </motion.div>
                </StudentLayout>
            </>
        );
    };

    export default InvoiceDetailsPage;