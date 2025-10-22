import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Edit, Trash2, Plus, X } from 'lucide-react';
import SuperAdminLayout from '@/components/Layout/SuperAdminLayout';
import { useToast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const initialSubscriptions = [
    { id: 1, name: 'Re-exam Fee', price: 50, cycle: 'oneTime', features: ['Pay to retake a failed exam.'] },
    { id: 2, name: 'Result Appeal Fee', price: 25, cycle: 'oneTime', features: ['Request a review of your exam result.'] },
    { id: 3, name: 'Annual Registration Fee', price: 200, cycle: 'yearly', features: ['Annual fee for platform access and services.'] },
];

const SubscriptionForm = ({ subscription, onSave, onCancel, t }) => {
    const [formData, setFormData] = useState(
        subscription || { name: '', price: '', cycle: 'oneTime', features: [''] }
    );

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleFeatureChange = (index, value) => {
        const newFeatures = [...formData.features];
        newFeatures[index] = value;
        setFormData(prev => ({ ...prev, features: newFeatures }));
    };
    
    const addFeature = () => {
        setFormData(prev => ({ ...prev, features: [...prev.features, ''] }));
    };

    const removeFeature = (index) => {
        const newFeatures = formData.features.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, features: newFeatures }));
    };

    const handleSubmit = () => onSave(formData);

    return (
        <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right text-muted-foreground">{t('planName')}</Label>
                <Input id="name" value={formData.name} onChange={handleChange} className="col-span-3 bg-background/50" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right text-muted-foreground">{t('price')}</Label>
                <Input id="price" type="number" value={formData.price} onChange={handleChange} className="col-span-3 bg-background/50" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="cycle" className="text-right text-muted-foreground">{t('billingCycle')}</Label>
                <Select onValueChange={(value) => setFormData(p => ({...p, cycle: value}))} defaultValue={formData.cycle}>
                    <SelectTrigger className="col-span-3 bg-background/50"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="oneTime">{t('oneTime')}</SelectItem>
                        <SelectItem value="monthly">{t('monthly')}</SelectItem>
                        <SelectItem value="yearly">{t('yearly')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-right text-muted-foreground pt-2">{t('planFeatures')}</Label>
                <div className="col-span-3 space-y-2">
                    {formData.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <Input value={feature} onChange={(e) => handleFeatureChange(index, e.target.value)} className="bg-background/50" />
                            <Button size="icon" variant="ghost" onClick={() => removeFeature(index)}><X className="h-4 w-4 text-red-500"/></Button>
                        </div>
                    ))}
                    <Button variant="outline" size="sm" onClick={addFeature}><Plus className="h-4 w-4 mr-2"/> {t('addFeature')}</Button>
                </div>
            </div>
            <DialogFooter>
                <DialogClose asChild><Button type="button" variant="secondary" onClick={onCancel}>{t('cancel')}</Button></DialogClose>
                <Button onClick={handleSubmit}>{t('saveChanges')}</Button>
            </DialogFooter>
        </div>
    );
};

const ManageSubscriptionsPage = () => {
    const { t } = useI18n();
    const { toast } = useToast();
    const [subscriptions, setSubscriptions] = useState(initialSubscriptions);
    const [dialogState, setDialogState] = useState({ open: false, mode: null, data: null });

    const handleSave = (data) => {
        if (dialogState.mode === 'add') {
            setSubscriptions([...subscriptions, { ...data, id: Date.now() }]);
            toast({ title: t('subscriptionAdded') });
        } else if (dialogState.mode === 'edit') {
            setSubscriptions(subscriptions.map(s => s.id === data.id ? data : s));
            toast({ title: t('subscriptionUpdated') });
        }
        setDialogState({ open: false, mode: null, data: null });
    };

    const handleDelete = (id) => {
        setSubscriptions(subscriptions.filter(s => s.id !== id));
        toast({ title: t('subscriptionDeleted'), variant: 'destructive' });
    };

    return (
        <>
            <Helmet>
                <title>{t('manageSubscriptions')}</title>
            </Helmet>
            <SuperAdminLayout pageTitle={t('manageSubscriptions')}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <Card className="bg-card/80 border-border/20">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-xl text-white">{t('subscriptions')}</CardTitle>
                            <Button onClick={() => setDialogState({ open: true, mode: 'add', data: null })}>
                                <PlusCircle className="mr-2 h-4 w-4" /> {t('createNewSubscription')}
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader><TableRow><TableHead>{t('planName')}</TableHead><TableHead>{t('price')}</TableHead><TableHead>{t('billingCycle')}</TableHead><TableHead className="text-right">{t('actions')}</TableHead></TableRow></TableHeader>
                                <TableBody>
                                    {subscriptions.map((sub) => (
                                        <TableRow key={sub.id}>
                                            <TableCell className="font-medium">{sub.name}</TableCell>
                                            <TableCell>{sub.price} {t('currency')}</TableCell>
                                            <TableCell>{t(sub.cycle)}</TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex gap-2 justify-end">
                                                    <Button variant="ghost" size="icon" onClick={() => setDialogState({ open: true, mode: 'edit', data: sub })}><Edit className="h-4 w-4 text-blue-400" /></Button>
                                                    <Dialog>
                                                        <DialogTrigger asChild><Button variant="ghost" size="icon"><Trash2 className="h-4 w-4 text-red-500" /></Button></DialogTrigger>
                                                        <DialogContent className="sm:max-w-[425px] bg-card border-border/30 text-white">
                                                            <DialogHeader><DialogTitle>{t('confirmDelete')}</DialogTitle><DialogDescription>{t('areYouSureDelete')}</DialogDescription></DialogHeader>
                                                            <DialogFooter>
                                                                <DialogClose asChild><Button variant="secondary">{t('cancel')}</Button></DialogClose>
                                                                <DialogClose asChild><Button variant="destructive" onClick={() => handleDelete(sub.id)}>{t('delete')}</Button></DialogClose>
                                                            </DialogFooter>
                                                        </DialogContent>
                                                    </Dialog>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </motion.div>
            </SuperAdminLayout>

            <Dialog open={dialogState.open} onOpenChange={(open) => !open && setDialogState({ open: false, mode: null, data: null })}>
                <DialogContent className="sm:max-w-lg bg-card border-border/30 text-white">
                    <DialogHeader><DialogTitle>{dialogState.mode === 'add' ? t('addSubscription') : t('editSubscription')}</DialogTitle></DialogHeader>
                    <SubscriptionForm subscription={dialogState.data} onSave={handleSave} onCancel={() => setDialogState({ open: false, mode: null, data: null })} t={t} />
                </DialogContent>
            </Dialog>
        </>
    );
};

export default ManageSubscriptionsPage;