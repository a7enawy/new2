
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { FcGoogle } from "react-icons/fc";
import { useI18n } from '@/context/I18nContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { useToast } from "@/components/ui/use-toast";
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

const LoginForm = ({ userType }) => {
    const { t, language } = useI18n();
    const navigate = useNavigate();
    const { toast } = useToast();
    const { signIn } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGoogleLogin = () => {
        toast({
            title: t('continueWithGoogle'),
            description: t('notImplementedFeature'),
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const { data, error } = await signIn(email, password);

        if (error || !data.user) {
            setIsLoading(false);
            return; // Error toast is handled in AuthContext
        }

        const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('user_type')
            .eq('id', data.user.id)
            .single();

        setIsLoading(false);

        if (profileError) {
            toast({ variant: "destructive", title: "Error fetching profile", description: profileError.message });
            await supabase.auth.signOut();
            return;
        }
        
        const expectedUserTypes = userType === 'superadmin' ? ['superadmin', 'financial_admin', 'registrar_admin'] : [userType];

        if (profile && expectedUserTypes.includes(profile.user_type)) {
            const dashboardPath = profile.user_type.includes('admin') ? '/superadmin/dashboard' : `/${profile.user_type}/dashboard`;
            navigate(dashboardPath);
        } else {
            toast({ variant: "destructive", title: "Access Denied", description: "You are not authorized to log in from this portal." });
            await supabase.auth.signOut();
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
        >
            <form onSubmit={handleSubmit} className="space-y-3"> 
                <div className="relative">
                    <Mail className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} /> 
                    <Input type="email" placeholder={t('emailPlaceholder')} required value={email} onChange={(e) => setEmail(e.target.value)} className={`h-10 text-sm bg-input ${language === 'ar' ? 'pr-10' : 'pl-10'}`} /> 
                </div>
                <div className="relative">
                    <Lock className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} /> 
                    <Input type="password" placeholder={t('passwordPlaceholder')} required value={password} onChange={(e) => setPassword(e.target.value)} className={`h-10 text-sm bg-input ${language === 'ar' ? 'pr-10' : 'pl-10'}`} /> 
                </div>
                <Button type="submit" className="w-full h-10 text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {t('loginButton')}
                </Button> 
            </form>

            <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-muted-foreground/30"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card/80 px-2 text-muted-foreground">{t('or')}</span>
                </div>
            </div>

            <Button variant="outline" className="w-full h-10 text-sm" onClick={handleGoogleLogin}>
                <FcGoogle className="mr-2 h-5 w-5" />
                {t('continueWithGoogle')}
            </Button>

            <div className="flex justify-between items-center mt-4"> 
                <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary text-xs" onClick={() => navigate('/register')}>{t('register')}</Button> 
                <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary text-xs" onClick={() => navigate('/forgot-password')}>{t('forgotPassword')}</Button> 
            </div>
        </motion.div>
    );
};

const LoginPage = () => {
    const { t, language, direction } = useI18n();
    const [activeTab, setActiveTab] = useState("student");
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            const redirect = async () => {
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('user_type')
                    .eq('id', user.id)
                    .single();
                
                if (profile) {
                    const dashboardPath = profile.user_type.includes('admin') ? '/superadmin/dashboard' : `/${profile.user_type}/dashboard`;
                    navigate(dashboardPath);
                }
            };
            redirect();
        }
    }, [user, navigate]);

    const images = {
        student: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2940&auto=format&fit=crop",
        lecturer: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2940&auto=format&fit=crop",
        superadmin: "https://images.unsplash.com/photo-1556761175-59736f823905?q=80&w=2940&auto=format&fit=crop"
    };

    return (
        <>
            <Helmet>
                <title>{t('loginTitle')}</title>
                <meta name="description" content="Login to Cambridge Exams Platform" />
            </Helmet>
            <div className={`min-h-screen flex flex-col ${language === 'ar' ? 'font-cairo' : 'font-sans'} bg-background`} dir={direction}>
                <Header />
                <div className="relative w-full flex-grow flex items-center justify-center p-4">
                    <AnimatePresence>
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            transition={{ duration: 0.7, ease: 'easeInOut' }}
                            className="absolute inset-0 w-full h-full bg-cover bg-center"
                            style={{backgroundImage: `url(${images[activeTab]})`}}
                        />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-background/70 backdrop-brightness-50"></div>
                    
                    <div className="relative z-10 w-full max-w-sm"> 
                        <div className="bg-card/80 backdrop-blur-lg p-6 sm:p-8 rounded-xl shadow-2xl border border-white/10"> 
                            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                                <TabsList className="grid w-full grid-cols-3 h-9 text-sm"> 
                                    <TabsTrigger value="student">{t('studentLoginTitle')}</TabsTrigger>
                                    <TabsTrigger value="lecturer">{t('lecturerLoginTitle')}</TabsTrigger>
                                    <TabsTrigger value="superadmin">{t('superAdminTitle')}</TabsTrigger>
                                </TabsList>
                                <TabsContent value="student">
                                    <div className="text-center my-5"> 
                                        <h2 className="text-xl font-bold tracking-tight text-white">{t('studentLoginTitle')}</h2> 
                                        <p className="text-muted-foreground mt-0.5 text-sm">{t('studentLoginSubtitle')}</p> 
                                    </div>
                                    <LoginForm userType="student" />
                                </TabsContent>
                                <TabsContent value="lecturer">
                                     <div className="text-center my-5"> 
                                        <h2 className="text-xl font-bold tracking-tight text-white">{t('lecturerLoginTitle')}</h2> 
                                        <p className="text-muted-foreground mt-0.5 text-sm">{t('lecturerLoginSubtitle')}</p> 
                                    </div>
                                    <LoginForm userType="lecturer" />
                                </TabsContent>
                                <TabsContent value="superadmin">
                                     <div className="text-center my-5"> 
                                        <h2 className="text-xl font-bold tracking-tight text-white">{t('superAdminTitle')}</h2> 
                                        <p className="text-muted-foreground mt-0.5 text-sm">{t('adminDashboardTitle')}</p> 
                                    </div>
                                    <LoginForm userType="superadmin" />
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </>
    );
};

export default LoginPage;
