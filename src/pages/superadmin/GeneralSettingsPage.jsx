import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
    import { Switch } from '@/components/ui/switch';
    import { Label } from '@/components/ui/label';
    import { Input } from '@/components/ui/input';
    import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
    import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
    import { useToast } from '@/components/ui/use-toast';
    import { FcGoogle } from 'react-icons/fc';

    const GeneralSettingsPage = () => {
        const { t, direction } = useI18n();
        const { toast } = useToast();

        const handleSaveSettings = () => {
            toast({
                title: t('settingsSaved'),
                description: t('generalSettingsSaved'),
            });
        };

        return (
            <>
                <Helmet>
                    <title>{t('generalSettings')}</title>
                </Helmet>
                <SuperAdminLayout pageTitle={t('generalSettings')}>
                    <motion.div
                        className="space-y-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {/* Language Settings */}
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader>
                                <CardTitle className="text-xl text-white">{t('siteLanguage')}</CardTitle>
                                <CardDescription>{t('selectDefaultLanguage')}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="w-full md:w-1/2">
                                    <Label htmlFor="language-select">{t('defaultLanguage')}</Label>
                                    <Select dir={direction} defaultValue="ar">
                                        <SelectTrigger id="language-select" className="mt-1 bg-input border-border/50">
                                            <SelectValue placeholder={t('defaultLanguage')} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="en">English</SelectItem>
                                            <SelectItem value="ar">العربية</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Google Login Settings */}
                        <Card className="bg-card/80 border-border/20">
                            <CardHeader>
                                <CardTitle className="text-xl text-white">{t('socialLoginSettings')}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                                    <div className="flex items-center gap-4">
                                        <FcGoogle className="h-8 w-8" />
                                        <span className="text-lg font-medium text-white">{t('continueWithGoogle')}</span>
                                    </div>
                                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                                        <Switch id="google-login-switch" defaultChecked />
                                        <Label htmlFor="google-login-switch" className="text-muted-foreground">{t('active')}</Label>
                                    </div>
                                </div>
                                <div>
                                    <Label htmlFor="google-client-id" className="text-sm font-medium text-muted-foreground">{t('googleClientId')}</Label>
                                    <Input id="google-client-id" placeholder="1234567890-abcde..." className="mt-1 bg-input border-border/50" />
                                </div>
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

    export default GeneralSettingsPage;