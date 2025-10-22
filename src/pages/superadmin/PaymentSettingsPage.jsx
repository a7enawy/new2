import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
    import { Switch } from '@/components/ui/switch';
    import { Label } from '@/components/ui/label';
    import { Input } from '@/components/ui/input';
    import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
    import { useToast } from '@/components/ui/use-toast';
    import { FaStripe, FaPaypal } from 'react-icons/fa';
    import { RiVisaLine } from "react-icons/ri";

    const GatewayCard = ({ name, icon, t }) => {
        return (
            <Card className="bg-background/50 border-border/30">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            {icon}
                            <CardTitle className="text-lg font-medium text-white">{name}</CardTitle>
                        </div>
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <Switch id={`gateway-${name}`} defaultChecked={name === 'Stripe'} />
                            <Label htmlFor={`gateway-${name}`} className="text-muted-foreground">{t('active')}</Label>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                    <div>
                        <Label htmlFor={`${name}-publishable-key`} className="text-sm font-medium text-muted-foreground">{t('publishableKey')}</Label>
                        <Input id={`${name}-publishable-key`} placeholder="pk_test_..." className="mt-1 bg-input border-border/50" />
                    </div>
                    <div>
                        <Label htmlFor={`${name}-secret-key`} className="text-sm font-medium text-muted-foreground">{t('secretKey')}</Label>
                        <Input id={`${name}-secret-key`} type="password" placeholder="sk_test_..." className="mt-1 bg-input border-border/50" />
                    </div>
                </CardContent>
            </Card>
        );
    };

    const PaymentSettingsPage = () => {
        const { t } = useI18n();
        const { toast } = useToast();

        const handleSaveSettings = () => {
            toast({
                title: t('settingsSaved'),
                description: t('paymentSettingsSaved'),
            });
        };

        const gateways = [
            { name: 'Stripe', icon: <FaStripe className="h-8 w-8 text-indigo-500" /> },
            { name: 'PayPal', icon: <FaPaypal className="h-8 w-8 text-blue-600" /> },
            { name: 'Visa', icon: <RiVisaLine className="h-8 w-8 text-blue-800" /> },
        ];

        return (
            <>
                <Helmet>
                    <title>{t('paymentSettings')}</title>
                </Helmet>
                <SuperAdminLayout pageTitle={t('paymentSettings')}>
                    <motion.div
                        className="space-y-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader>
                                <CardTitle className="text-xl text-white">{t('paymentGateways')}</CardTitle>
                                <CardDescription>{t('localJordanianPayments')}</CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                                {gateways.map((gateway) => (
                                    <GatewayCard key={gateway.name} name={gateway.name} icon={gateway.icon} t={t} />
                                ))}
                            </CardContent>
                        </Card>
                        
                        <div className="flex justify-end">
                            <Button onClick={handleSaveSettings}>{t('saveChanges')}</Button>
                        </div>
                    </motion.div>
                </SuperAdminLayout>
            </>
        );
    };

    export default PaymentSettingsPage;