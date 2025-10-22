import React from 'react';
    import { motion } from 'framer-motion';
    import { useI18n } from '@/context/I18nContext';
    import { Button } from '@/components/ui/button';
    import { cn } from '@/lib/utils';
    
    const Header = () => {
        const { t, toggleLanguage, language } = useI18n();

        const LanguageSwitcher = () => {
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

        return (
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={cn(
                    "w-full z-50 bg-background/50 backdrop-blur-lg border-b border-border/20",
                    language === 'ar' ? 'font-cairo' : 'font-sans'
                )}
            >
                <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                    <div className="flex items-center gap-2">
                        <img src="https://horizons-cdn.hostinger.com/6b0c69c9-cf47-4447-9b30-4ec58961a701/3ab62dec2ae0b016a7eb41d41b2f625b.jpg" alt="Cambridge Education College Logo" className="h-10 w-auto" />
                    </div>
                    <nav className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            className="text-muted-foreground hover:text-white transition-colors"
                            onClick={() => {
                                alert(t('notImplementedFeature'));
                            }}
                        >
                            {t('about')}
                        </Button>
                        <Button
                            variant="ghost"
                            className="text-muted-foreground hover:text-white transition-colors"
                            onClick={() => {
                                alert(t('notImplementedFeature'));
                            }}
                        >
                            {t('contactUs')}
                        </Button>
                        <div className="w-px h-6 bg-border/50"></div>
                        <LanguageSwitcher />
                    </nav>
                </div>
            </motion.header>
        );
    };

    export default Header;