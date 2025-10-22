import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";
import { Shield, User, UserCog, DollarSign, UserPlus as UserPlusIcon } from 'lucide-react';

const usersData = [
  { id: '1', name: 'Dr. John Doe', email: 'john.doe@example.com', role: 'lecturer' },
  { id: '2', name: 'Ahmed Ali', email: 'ahmed.ali@example.com', role: 'student' },
  { id: '3', name: 'Admin User', email: 'admin@example.com', role: 'superadmin' },
  { id: '4', name: 'Financial Officer', email: 'finance@example.com', role: 'financial_admin' },
  { id: '5', name: 'Registrar', email: 'registrar@example.com', role: 'registrar_admin' },
];

const roleIcons = {
    student: <User className="h-5 w-5 text-blue-400" />,
    lecturer: <UserCog className="h-5 w-5 text-teal-400" />,
    superadmin: <Shield className="h-5 w-5 text-red-500" />,
    financial_admin: <DollarSign className="h-5 w-5 text-green-500" />,
    registrar_admin: <UserPlusIcon className="h-5 w-5 text-purple-500" />,
};

const PermissionsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();
    const [users, setUsers] = useState(usersData);

    const handleRoleChange = (userId, newRole) => {
        setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    };
    
    const handleSaveChanges = () => {
        toast({
            title: t('settingsSaved'),
            description: t('permissionsUpdated'),
        });
    };

    const tRole = (role) => {
        const roleMap = {
            student: t('studentLoginTitle'),
            lecturer: t('lecturerLoginTitle'),
            superadmin: t('roleSuperAdmin'),
            financial_admin: t('roleFinancialAdmin'),
            registrar_admin: t('roleRegistrarAdmin'),
        };
        return roleMap[role] || role;
    };

    return (
        <>
            <Helmet>
                <title>{t('permissions')}</title>
            </Helmet>
            <SuperAdminLayout pageTitle={t('permissions')}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                >
                   <Card className="bg-card/80 border-border/20">
                        <CardHeader>
                            <CardTitle className="text-xl text-white">{t('userPermissions')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>{t('fullName')}</TableHead>
                                        <TableHead>{t('emailLabel')}</TableHead>
                                        <TableHead>{t('role')}</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-medium text-white">{user.name}</TableCell>
                                            <TableCell className="text-muted-foreground">{user.email}</TableCell>
                                            <TableCell>
                                                <Select
                                                    value={user.role}
                                                    onValueChange={(value) => handleRoleChange(user.id, value)}
                                                >
                                                    <SelectTrigger className="w-[220px] bg-background/50 border-border/30">
                                                        <div className="flex items-center gap-2">
                                                            {roleIcons[user.role]}
                                                            <SelectValue placeholder={t('role')} />
                                                        </div>
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="student">{tRole('student')}</SelectItem>
                                                        <SelectItem value="lecturer">{tRole('lecturer')}</SelectItem>
                                                        <SelectItem value="registrar_admin">{tRole('registrar_admin')}</SelectItem>
                                                        <SelectItem value="financial_admin">{tRole('financial_admin')}</SelectItem>
                                                        <SelectItem value="superadmin">{tRole('superadmin')}</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <div className="flex justify-end">
                        <Button onClick={handleSaveChanges}>{t('saveChanges')}</Button>
                    </div>
                </motion.div>
            </SuperAdminLayout>
        </>
    );
};

export default PermissionsPage;