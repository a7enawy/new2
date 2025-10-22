import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
    import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
    import { useToast } from '@/components/ui/use-toast';
    import { Database, Folder, Package, Cloud, HardDrive } from 'lucide-react';

    const BackupCard = ({ title, icon, onBackup }) => {
        const { t } = useI18n();
        return (
            <Card className="bg-card/80 border-border/20 text-center">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit">
                        {icon}
                    </div>
                    <CardTitle className="text-xl text-white mt-4">{title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button onClick={() => onBackup('online')} className="flex-1">
                        <Cloud className="mr-2 h-4 w-4" /> {t('onlineBackup')}
                    </Button>
                    <Button onClick={() => onBackup('offline')} variant="outline" className="flex-1">
                        <HardDrive className="mr-2 h-4 w-4" /> {t('offlineBackup')}
                    </Button>
                </CardContent>
            </Card>
        );
    };

    const BackupSettingsPage = () => {
        const { t } = useI18n();
        const { toast } = useToast();

        const handleBackup = (type, method) => {
            toast({
                title: t('backupInProgress'),
                description: `${t('starting')} ${method} ${type} ${t('backupProcess')}.`,
            });
        };

        return (
            <>
                <Helmet>
                    <title>{t('backupSystems')}</title>
                </Helmet>
                <SuperAdminLayout pageTitle={t('backupSystems')}>
                    <motion.div
                        className="space-y-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="text-center max-w-2xl mx-auto">
                            <h2 className="text-2xl font-bold text-white">{t('backupSystems')}</h2>
                            <p className="text-muted-foreground mt-2">{t('backupDescription')}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <BackupCard 
                                title={t('databaseBackup')} 
                                icon={<Database className="h-8 w-8" />} 
                                onBackup={(method) => handleBackup('database', method)}
                            />
                            <BackupCard 
                                title={t('filesBackup')} 
                                icon={<Folder className="h-8 w-8" />} 
                                onBackup={(method) => handleBackup('files', method)}
                            />
                            <BackupCard 
                                title={t('fullBackup')} 
                                icon={<Package className="h-8 w-8" />} 
                                onBackup={(method) => handleBackup('full', method)}
                            />
                        </div>
                    </motion.div>
                </SuperAdminLayout>
            </>
        );
    };

    export default BackupSettingsPage;