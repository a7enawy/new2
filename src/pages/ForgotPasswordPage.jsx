
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, Loader2 } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { supabase } from '@/lib/customSupabaseClient';

const Footer = () => {
    const { t } = useI18n();
    return (
        <footer className="w-full py-4">
            <div className="container mx-auto text-center text-muted-foreground text-xs">
               {t('footerText')}
            </div>
        </footer>
    );
};

const ForgotPasswordPage = () => {
    const { t, language, direction } = useI18n();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSendLink = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });
        setIsLoading(false);

        if (error) {
            toast({
                variant: 'destructive',
                title: t('error'),
                description: error.message,
            });
        } else {
            toast({
                title: t('passwordResetSent'),
                description: t('passwordResetSentDesc'),
            });
        }
    };

    return (
        <>
            <Helmet>
                <title>{t('forgotPasswordTitle')}</title>
                <meta name="description" content="Reset your password for Cambridge Exams Platform" />
            </Helmet>
            <div className={`min-h-screen flex flex-col ${language === 'ar' ? 'font-cairo' : 'font-sans'} bg-background`} dir={direction}>
                <Header />
                <div className="relative w-full flex-grow flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 w-full h-full bg-cover bg-center"
                        style={{backgroundImage: `url(https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=2940&auto=format&fit=crop)`}}
                    />
                    <div className="absolute inset-0 bg-background/70 backdrop-brightness-50"></div>
                    
                    <motion.div 
                        className="relative z-10 w-full max-w-sm"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="bg-card/80 backdrop-blur-lg p-6 sm:p-8 rounded-xl shadow-2xl border border-white/10">
                            <div className="text-center mb-6">
                                <h2 className="text-2xl font-bold tracking-tight text-white">{t('forgotPasswordTitle')}</h2>
                                <p className="text-muted-foreground mt-1 text-sm">{t('forgotPasswordSubtitle')}</p>
                            </div>
                            <form onSubmit={handleSendLink} className="space-y-4">
                                <div className="relative">
                                    <Mail className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
                                    <Input type="email" placeholder={t('emailPlaceholder')} required value={email} onChange={(e) => setEmail(e.target.value)} className={`h-10 text-sm bg-input ${language === 'ar' ? 'pr-10' : 'pl-10'}`} />
                                </div>
                                <Button type="submit" className="w-full h-10 text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {t('sendResetLinkButton')}
                                </Button>
                            </form>
                            <div className="text-center mt-4">
                                <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary text-xs" onClick={() => navigate('/')}>
                                    {t('backToLogin')}
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
                 <div className="absolute bottom-0 left-0 right-0 z-20">
                    <Footer />
                </div>
            </div>
        </>
    );
};

export default ForgotPasswordPage;
