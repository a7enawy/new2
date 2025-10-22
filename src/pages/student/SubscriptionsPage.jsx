import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import StudentLayout from '@/components/Layout/StudentLayout';
import { useToast } from '@/components/ui/use-toast';
import { CheckCircle2, Zap } from 'lucide-react';

const FeeCard = ({ name, price, description, cycle, t, onPay }) => {
    const getPriceLabel = () => {
        switch (cycle) {
            case 'oneTime':
                return <span className="text-sm font-normal text-muted-foreground">{t('oneTime')}</span>;
            case 'yearly':
                return <span className="text-sm font-normal text-muted-foreground">{t('perYear')}</span>;
            default:
                return '';
        }
    };

    return (
        <Card className="relative flex flex-col bg-card/80 border-border/20 hover:border-primary/50 transition-all duration-300">
            <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-2">
                    <Zap className="h-6 w-6 text-accent" />
                    {name}
                </CardTitle>
                <CardDescription className="text-4xl font-bold text-primary">{price} <span className="text-sm font-normal text-muted-foreground">{t('currency')}</span></CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                <p className="text-muted-foreground">{description}</p>
            </CardContent>
            <CardFooter className="flex-col items-stretch gap-2">
                <Button className="w-full" onClick={() => onPay(name)}>
                    {t('payNow')}
                </Button>
                <div className="text-center text-xs text-muted-foreground">{getPriceLabel()}</div>
            </CardFooter>
        </Card>
    );
};

const SubscriptionsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();

    const handlePayment = (feeName) => {
        toast({
            title: t('payNow'),
            description: `${t('notImplementedFeature')} - ${feeName}`,
        });
    };

    const fees = [
        { name: t('reExamFee'), price: 50, description: t('reExamFeeDesc'), cycle: 'oneTime' },
        { name: t('resultAppealFee'), price: 25, description: t('resultAppealFeeDesc'), cycle: 'oneTime' },
        { name: t('annualRegistrationFee'), price: 200, description: t('annualRegistrationFeeDesc'), cycle: 'yearly' },
    ];

    return (
        <>
            <Helmet>
                <title>{t('subscriptions')}</title>
                <meta name="description" content={t('subscriptionsPageTitle')} />
            </Helmet>
            <StudentLayout pageTitle={t('subscriptions')}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8"
                >
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-white">{t('subscriptionsPageTitle')}</h2>
                        <p className="text-muted-foreground mt-2">{t('subscriptionsPageDescription')}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {fees.map((fee, i) => (
                            <FeeCard key={i} {...fee} t={t} onPay={handlePayment} />
                        ))}
                    </div>
                </motion.div>
            </StudentLayout>
        </>
    );
};

export default SubscriptionsPage;