import React from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
    import { Award, Download } from 'lucide-react';
    import StudentLayout from '@/components/Layout/StudentLayout';
    import { useToast } from "@/components/ui/use-toast";

    const certificates = [
        { id: 1, title: 'Certificate of Excellence - Advanced Calculus', date: 'June 1, 2025' },
        { id: 2, title: 'Certificate of Completion - Modern Physics', date: 'May 20, 2025' },
    ];

    const CertificatesPage = () => {
        const { t } = useI18n();
        const { toast } = useToast();

        const handleDownload = (certificateTitle) => {
            toast({
                title: t('downloadingCertificate'),
                description: certificateTitle,
            });
        };

        return (
            <>
                <Helmet>
                    <title>{t('certificatesPageTitle')}</title>
                </Helmet>
                <StudentLayout pageTitle={t('certificatesPageTitle')}>
                    <motion.div
                        className="space-y-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        {certificates.length > 0 ? certificates.map((cert, index) => (
                            <motion.div
                                key={cert.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="bg-card/80 border-border/20">
                                    <CardContent className="p-6 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <Award className="h-10 w-10 text-yellow-400" />
                                            <div>
                                                <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                                                <p className="text-sm text-muted-foreground">{t('issueDate')}: {cert.date}</p>
                                            </div>
                                        </div>
                                        <Button onClick={() => handleDownload(cert.title)}>
                                            <Download className="mr-2 h-4 w-4" /> {t('download')}
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )) : (
                            <Card className="bg-card/80 border-border/20">
                                <CardContent className="p-12 text-center">
                                    <p className="text-muted-foreground">{t('noCertificatesFound')}</p>
                                </CardContent>
                            </Card>
                        )}
                    </motion.div>
                </StudentLayout>
            </>
        );
    };

    export default CertificatesPage;