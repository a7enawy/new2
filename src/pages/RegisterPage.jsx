import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Users, BookOpen, Phone, Upload, Loader2 } from 'lucide-react';
import { FcGoogle } from "react-icons/fc";
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/context/AuthContext';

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

const RegisterPage = () => {
    const { t, language, direction } = useI18n();
    const navigate = useNavigate();
    const { toast } = useToast();
    const { signUp } = useAuth();
    
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [userType, setUserType] = useState('');
    const [programId, setProgramId] = useState('');
    const [isLoading, setIsLoading] = useState(false);


    const handleRegister = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast({
                variant: 'destructive',
                title: "Passwords do not match",
                description: "Please check your password and try again.",
            });
            return;
        }
        if (!userType) {
            toast({
                variant: 'destructive',
                title: "User type required",
                description: "Please select if you are a student or a lecturer.",
            });
            return;
        }

        setIsLoading(true);
        const { error } = await signUp(email, password, {
            data: {
                full_name: fullName,
                user_type: userType,
                phone: phone,
                program_id: userType === 'student' ? programId : null,
            }
        });
        setIsLoading(false);

        if (!error) {
            toast({
                title: "Account Created Successfully!",
                description: "Please check your email to verify your account.",
            });
            navigate('/');
        }
    };

    const handleGoogleRegister = () => {
        toast({
            title: t('continueWithGoogle'),
            description: t('notImplementedFeature'),
        });
    };
    
    const handleUploadPicture = () => {
        toast({
            title: t('uploadProfilePicture'),
            description: t('notImplementedFeature'),
        });
    };

    const faculties = [
        { value: 'engineering', label: t('facultyOfEngineering') },
        { value: 'computer-science', label: t('facultyOfComputerScience') },
        { value: 'business', label: t('facultyOfBusiness') },
        { value: 'medicine', label: t('facultyOfMedicine') },
        { value: 'law', label: t('facultyOfLaw') },
        { value: 'arts', label: t('facultyOfArts') },
    ];

    return (
        <>
            <Helmet>
                <title>{t('registerTitle')}</title>
                <meta name="description" content="Create a new account on Cambridge Exams Platform" />
            </Helmet>
            <div className={`min-h-screen flex flex-col ${language === 'ar' ? 'font-cairo' : 'font-sans'} bg-background`} dir={direction}>
                <Header />
                <div className="relative w-full flex-grow flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 w-full h-full bg-cover bg-center"
                        style={{backgroundImage: `url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2942&auto=format&fit=crop)`}}
                    />
                    <div className="absolute inset-0 bg-background/70 backdrop-brightness-50"></div>
                    
                    <motion.div 
                        className="relative z-10 w-full max-w-md"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="bg-card/80 backdrop-blur-lg p-6 sm:p-8 rounded-xl shadow-2xl border border-white/10">
                            <div className="text-center mb-6">
                                <h2 className="text-2xl font-bold tracking-tight text-white">{t('registerTitle')}</h2>
                                <p className="text-muted-foreground mt-1 text-sm">{t('registerSubtitle')}</p>
                            </div>
                            <form onSubmit={handleRegister} className="space-y-4">
                                <div className="relative">
                                    <User className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
                                    <Input type="text" placeholder={t('fullNamePlaceholder')} required value={fullName} onChange={(e) => setFullName(e.target.value)} className={`h-10 text-sm bg-input ${language === 'ar' ? 'pr-10' : 'pl-10'}`} />
                                </div>
                                <div className="relative">
                                    <Mail className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
                                    <Input type="email" placeholder={t('emailPlaceholder')} required value={email} onChange={(e) => setEmail(e.target.value)} className={`h-10 text-sm bg-input ${language === 'ar' ? 'pr-10' : 'pl-10'}`} />
                                </div>
                                 <div className="relative">
                                    <Phone className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
                                    <Input type="tel" placeholder={t('phoneNumberPlaceholder')} required value={phone} onChange={(e) => setPhone(e.target.value)} className={`h-10 text-sm bg-input ${language === 'ar' ? 'pr-10' : 'pl-10'}`} />
                                </div>
                                <div className="relative">
                                    <Lock className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
                                    <Input type="password" placeholder={t('passwordPlaceholder')} required value={password} onChange={(e) => setPassword(e.target.value)} className={`h-10 text-sm bg-input ${language === 'ar' ? 'pr-10' : 'pl-10'}`} />
                                </div>
                                <div className="relative">
                                    <Lock className={`absolute ${language === 'ar' ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground`} />
                                    <Input type="password" placeholder={t('confirmPasswordPlaceholder')} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={`h-10 text-sm bg-input ${language === 'ar' ? 'pr-10' : 'pl-10'}`} />
                                </div>
                                <div className="relative">
                                    <Select dir={direction} onValueChange={setUserType} value={userType}>
                                        <SelectTrigger className="h-10 text-sm bg-input">
                                            <div className="flex items-center gap-2">
                                                <Users className="h-4 w-4 text-muted-foreground" />
                                                <SelectValue placeholder={t('userType')} />
                                            </div>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="student">{t('studentLoginTitle')}</SelectItem>
                                            <SelectItem value="lecturer">{t('lecturerLoginTitle')}</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {userType === 'student' && (
                                    <motion.div initial={{opacity:0, height: 0}} animate={{opacity:1, height: 'auto'}} transition={{duration: 0.3}} className="overflow-hidden">
                                        <div className="relative mt-4">
                                            <Select dir={direction} onValueChange={setProgramId} value={programId}>
                                                <SelectTrigger className="h-10 text-sm bg-input">
                                                    <div className="flex items-center gap-2">
                                                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                                                        <SelectValue placeholder={t('selectYourProgram')} />
                                                    </div>
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {faculties.map(faculty => (
                                                        <SelectItem key={faculty.value} value={faculty.value}>{faculty.label}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </motion.div>
                                )}
                                 {userType && (
                                    <motion.div initial={{opacity:0, height: 0}} animate={{opacity:1, height: 'auto'}} transition={{duration: 0.3}} className="overflow-hidden">
                                        <div className="relative mt-4">
                                            <Button type="button" variant="outline" className="w-full h-10 text-sm" onClick={handleUploadPicture}>
                                                <Upload className="mr-2 h-4 w-4" />
                                                {t('uploadProfilePicture')}
                                            </Button>
                                        </div>
                                    </motion.div>
                                 )}
                                <Button type="submit" className="w-full h-10 text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {t('registerButton')}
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

                            <Button variant="outline" className="w-full h-10 text-sm" onClick={handleGoogleRegister}>
                                <FcGoogle className="mr-2 h-5 w-5" />
                                {t('continueWithGoogle')}
                            </Button>

                            <div className="text-center mt-4">
                                <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary text-xs" onClick={() => navigate('/')}>
                                    {t('alreadyHaveAccount')} {t('loginButton')}
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </div>
                <Footer />
            </div>
        </>
    );
};

export default RegisterPage;