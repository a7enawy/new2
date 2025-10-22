import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import NotificationBell from '@/components/NotificationBell';
import { 
    LayoutDashboard, BookOpen, BarChart2, Award, CreditCard, User, Menu, X, LogOut, Briefcase, FileSignature, LineChart
} from 'lucide-react';

const studentNotifications = [
    { id: 1, text: 'Your grade for Calculus II has been published.', time: '2 hours ago', read: false },
    { id: 2, text: 'A new exam has been assigned to you: Advanced Algebra.', time: '1 day ago', read: false },
    { id: 3, text: 'Your certificate for "Intro to Programming" is available.', time: '3 days ago', read: true },
];

const LanguageSwitcher = () => {
    const { toggleLanguage, language } = useI18n();
    return (
        <Button
            variant="outline"
            className="text-white bg-white/5 border-white/20 hover:bg-white/10 flex items-center gap-2 px-3"
            onClick={toggleLanguage}
            aria-label="Toggle language"
        >
            {language === 'ar' ? (
                <>
                    <span className="text-sm font-semibold">EN</span>
                    <img src="https://flagcdn.com/us.svg" width="20" alt="USA Flag" />
                </>
            ) : (
                <>
                    <span className="text-sm font-semibold">AR</span>
                    <img src="https://flagcdn.com/jo.svg" width="20" alt="Jordan Flag" />
                </>
            )}
        </Button>
    );
};

const Sidebar = ({ isOpen, setIsOpen }) => {
    const { t, direction } = useI18n();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { name: t('dashboard'), icon: LayoutDashboard, path: '/student/dashboard' },
        { name: t('myExams'), icon: BookOpen, path: '/student/my-exams' },
        { name: t('myAssignments'), icon: FileSignature, path: '/student/assignments' },
        { name: t('results'), icon: BarChart2, path: '/student/results' },
        { name: t('performanceAnalysis'), icon: LineChart, path: '/student/performance' },
        { name: t('certificates'), icon: Award, path: '/student/certificates' },
        { name: t('payments'), icon: CreditCard, path: '/student/payments' },
        { name: t('subscriptions'), icon: Briefcase, path: '/student/subscriptions' },
        { name: t('profile'), icon: User, path: '/student/profile' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };
    
    const handleLinkClick = (path) => {
        if (window.innerWidth < 768) {
            setIsOpen(false);
        }
    };
    
    const sidebarRtlStyles = direction === 'rtl' ? 'border-l' : 'border-r';
    const sidebarAnimation = direction === 'rtl' ? { x: '100%' } : { x: '-100%' };

    const NavLinks = () => (
        <nav className="flex-grow p-4 space-y-2">
            {navItems.map(item => (
                <Link 
                    key={item.name} 
                    to={item.path}
                    onClick={() => handleLinkClick(item.path)}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${ 
                        location.pathname.startsWith(item.path)
                        ? 'bg-primary/10 text-primary' 
                        : 'text-muted-foreground hover:bg-white/5 hover:text-white'
                    }`}
                >
                    <item.icon className="h-4 w-4" /> 
                    <span>{item.name}</span>
                </Link>
            ))}
        </nav>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside 
                className={`hidden md:flex w-64 bg-card text-card-foreground flex-col ${sidebarRtlStyles} border-border/20`}
            >
                 <div className="p-5 flex items-center gap-3 border-b border-border/20"> 
                    <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex flex-col">
                        <span className="text-base font-bold tracking-tight text-white">{user?.name || t('studentLoginTitle')}</span>
                        <span className="text-xs text-muted-foreground">{t('studentLoginTitle')}</span>
                    </div>
                </div>
                <NavLinks />
                <div className="p-3 mt-auto border-t border-border/20"> 
                    <Button onClick={handleLogout} variant="outline" className="w-full justify-start gap-3 text-muted-foreground hover:text-red-400 hover:border-red-400/50 text-sm"> 
                        <LogOut className="h-4 w-4" /> 
                        <span>{t('logout')}</span>
                    </Button>
                </div>
            </aside>

            {/* Mobile Sidebar */}
            <AnimatePresence>
            {isOpen && (
                <>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 bg-black/60 z-30 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
                <motion.aside
                    initial={sidebarAnimation}
                    animate={{ x: 0 }}
                    exit={sidebarAnimation}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className={`fixed top-0 ${direction === 'rtl' ? 'right-0' : 'left-0'} h-full w-64 bg-card text-card-foreground flex flex-col z-40 md:hidden ${sidebarRtlStyles} border-border/20`}
                >
                    <div className="p-5 flex items-center justify-between border-b border-border/20"> 
                        <div className="flex items-center gap-3">
                            <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full object-cover" />
                            <span className="text-lg font-bold tracking-tight">{user?.name || t('studentLoginTitle')}</span> 
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                            <X className="h-5 w-5" /> 
                        </Button>
                    </div>
                    <NavLinks />
                    <div className="p-3 mt-auto border-t border-border/20"> 
                        <Button onClick={handleLogout} variant="outline" className="w-full justify-start gap-3 text-muted-foreground hover:text-red-400 hover:border-red-400/50 text-sm"> 
                            <LogOut className="h-4 w-4" /> 
                            <span>{t('logout')}</span>
                        </Button>
                    </div>
                </motion.aside>
                </>
            )}
            </AnimatePresence>
        </>
    );
};

const PageHeader = ({ title, onMenuClick }) => {
    return (
        <header className="flex justify-between items-center mb-6"> 
            <div className="flex items-center gap-3"> 
                 <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick}>
                    <Menu className="h-5 w-5"/> 
                </Button>
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl md:text-2xl font-bold text-white" 
                >
                    {title}
                </motion.h1>
            </div>
            <div className="flex items-center gap-2">
                <NotificationBell notifications={studentNotifications} allNotificationsLink="/student/notifications" />
                <LanguageSwitcher />
            </div>
        </header>
    );
};

const StudentLayout = ({ pageTitle, children }) => {
    const { language, direction } = useI18n();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className={`min-h-screen flex ${language === 'ar' ? 'font-cairo' : 'font-sans'} bg-background`} dir={direction}>
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
            <main className="flex-1 p-3 md:p-6 overflow-y-auto"> 
                <PageHeader title={pageTitle} onMenuClick={() => setIsSidebarOpen(true)} />
                {children}
            </main>
        </div>
    );
};

export default StudentLayout;