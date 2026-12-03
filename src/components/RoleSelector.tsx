import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { CheckCircle2, Users, Briefcase, Building2, User, PlusCircle } from 'lucide-react';
import type { UserInfo } from '@/hooks/useQuestionnaire';
import { useLanguage } from '@/contexts/LanguageContext';
import type { TranslationKey } from '@/lib/i18n';
import { localizeJobTitle } from '@/lib/localize';
import { companyLabel } from '@/lib/utils';

interface RoleSelectorProps {
  roles: string[];
  selectedRole: string | null;
  onSelectRole: (role: string) => void;
  userInfo: UserInfo;
  onUpdateUserInfo: (info: UserInfo) => void;
  onConfirm: () => void;
}

type JobTitle = { title: string; company: 'Company A' | 'Company B'; role: 'strategique' | 'operationnel' };

// Liste des postes par entreprise avec type de rôle
const INITIAL_jobTitles: JobTitle[] = [
  { title: "Chargé d'affaire", company: 'Company A', role: 'operationnel' },
  { title: "Chargé d'affaire (binôme)", company: 'Company B', role: 'operationnel' },
  { title: 'Chef de projet', company: 'Company B', role: 'strategique' },
  { title: 'Chef de projet', company: 'Company A', role: 'strategique' },
  { title: 'Contrôleur FAT Élec', company: 'Company A', role: 'operationnel' },
  { title: 'Contrôleur FAT Méca', company: 'Company A', role: 'operationnel' },
  { title: 'Contrôleur Méca', company: 'Company B', role: 'operationnel' },
  { title: 'Approvisionneur', company: 'Company A', role: 'operationnel' },
  { title: "Responsable d'achat", company: 'Company A', role: 'strategique' },
  { title: "Responsable d'achat", company: 'Company B', role: 'strategique' },
  { title: 'Planificateur', company: 'Company A', role: 'operationnel' },
  { title: 'Responsable de contrôle opérationnel', company: 'Company B', role: 'strategique' },
  { title: 'Responsable de contrôle opérationnel', company: 'Company A', role: 'strategique' },
  { title: 'Responsable Moyens & Outillages - Qualité & Sécurité', company: 'Company B', role: 'strategique' },
  { title: "Assistant de chargé d'affaire (binôme côté production)", company: 'Company B', role: 'operationnel' },
  { title: 'Agent de logistique', company: 'Company B', role: 'operationnel' },
  { title: 'Assistant de responsable production (ARP)', company: 'Company B', role: 'operationnel' },
];

// Titres (français ou anglais) donnant accès aux questions stratégiques
const STRATEGIC_TITLE = /^(responsable|chef|direct|manager|head)|\b(manager|director)\b/i;

export function RoleSelector({
  roles,
  selectedRole,
  onSelectRole,
  userInfo,
  onUpdateUserInfo,
  onConfirm,
}: RoleSelectorProps) {
  const { lang, t } = useLanguage();
  const [errors, setErrors] = useState<Record<string, TranslationKey | ''>>({});
  const [selectedJobTitle, setSelectedJobTitle] = useState<string>('');
  const [jobTitles, setJobTitles] = useState<JobTitle[]>(() => {
    try {
      const saved = localStorage.getItem('customJobTitles');
      const custom: JobTitle[] = saved ? JSON.parse(saved) : [];
      return [...INITIAL_jobTitles, ...custom];
    } catch {
      return INITIAL_jobTitles;
    }
  });
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customJobTitle, setCustomJobTitle] = useState('');

  // Map role names to display names and descriptions
  const roleConfig: Record<
    string,
    { label: string; description: string; icon: React.ReactNode }
  > = {
    'Stratégique: un responsable de service, chef de projet': {
      label: 'Rôle Stratégique',
      description: 'Responsable de service, Chef de projet',
      icon: <Briefcase className="w-6 h-6" />,
    },
    'Tous les acteurs impliqués dans la collaboration': {
      label: 'Tous les Acteurs',
      description: 'Tous les acteurs impliqués dans la collaboration',
      icon: <Users className="w-6 h-6" />,
    },
  };

  // Filtrer les postes selon l'entreprise sélectionnée
  const filteredJobTitles = userInfo.company
    ? jobTitles.filter((j) => j.company === userInfo.company)
    : [];

  const validate = () => {
    const newErrors: Record<string, TranslationKey> = {};
    if (!userInfo.company) newErrors.company = 'form.errorCompany';
    if (!userInfo.firstName.trim()) newErrors.firstName = 'form.errorFirstName';
    if (!userInfo.lastName.trim()) newErrors.lastName = 'form.errorLastName';
    if (!selectedJobTitle) newErrors.jobTitle = 'form.errorJobTitle';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirm = () => {
    if (validate()) {
      onConfirm();
    }
  };

  const isFormComplete =
    userInfo.company !== null &&
    userInfo.firstName.trim() !== '' &&
    userInfo.lastName.trim() !== '' &&
    selectedJobTitle !== '';

  return (
    <div className="w-full space-y-10">

      {/* ── Section 1 : Informations personnelles ── */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-1 flex items-center gap-2">
            <User className="w-6 h-6 text-primary" />
            {t('form.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('form.intro')}
          </p>
        </div>

        {/* Entreprise */}
        <div className="mb-6">
          <span className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" />
            {t('form.company')} <span className="text-destructive">*</span>
          </span>
          <div className="flex gap-3 mt-2">
            {/* Company A */}
            <button
              type="button"
              onClick={() => {
                onUpdateUserInfo({ ...userInfo, company: 'Company A' });
                setSelectedJobTitle(''); // Reset job title when company changes
                setErrors((e) => ({ ...e, company: '', jobTitle: '' }));
              }}
              className={`relative flex-1 py-4 px-5 rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center gap-2 ${
                userInfo.company === 'Company A'
                  ? 'border-primary bg-primary/5 shadow-md ring-2 ring-primary/20'
                  : 'border-border bg-card hover:border-primary/50 hover:bg-primary/5'
              }`}
            >
              <div className="h-16 w-48 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-foreground">Company A</span>
              </div>
              {userInfo.company === 'Company A' && (
                <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
              )}
            </button>

            {/* Company B */}
            <button
              type="button"
              onClick={() => {
                onUpdateUserInfo({ ...userInfo, company: 'Company B' });
                setSelectedJobTitle(''); // Reset job title when company changes
                setErrors((e) => ({ ...e, company: '', jobTitle: '' }));
              }}
              className={`relative flex-1 py-4 px-5 rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center gap-2 ${
                userInfo.company === 'Company B'
                  ? 'border-primary bg-primary/5 shadow-md ring-2 ring-primary/20'
                  : 'border-border bg-card hover:border-primary/50 hover:bg-primary/5'
              }`}
            >
              <div className="h-16 w-48 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-foreground">Company B</span>
              </div>
              {userInfo.company === 'Company B' && (
                <CheckCircle2 className="w-4 h-4 text-primary absolute top-2 right-2" />
              )}
            </button>
          </div>
          {errors.company && (
            <p className="text-destructive text-xs mt-1">{t(errors.company)}</p>
          )}
        </div>

        {/* Prénom & Nom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="space-y-1">
            <Label htmlFor="firstName" className="text-sm font-semibold text-foreground">
              {t('form.firstName')} <span className="text-destructive">*</span>
            </Label>
            <Input
              id="firstName"
              placeholder={t('form.firstNamePlaceholder')}
              value={userInfo.firstName}
              onChange={(e) => {
                onUpdateUserInfo({ ...userInfo, firstName: e.target.value });
                setErrors((err) => ({ ...err, firstName: '' }));
              }}
              className={errors.firstName ? 'border-destructive' : ''}
            />
            {errors.firstName && (
              <p className="text-destructive text-xs">{t(errors.firstName)}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label htmlFor="lastName" className="text-sm font-semibold text-foreground">
              {t('form.lastName')} <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lastName"
              placeholder={t('form.lastNamePlaceholder')}
              value={userInfo.lastName}
              onChange={(e) => {
                onUpdateUserInfo({ ...userInfo, lastName: e.target.value });
                setErrors((err) => ({ ...err, lastName: '' }));
              }}
              className={errors.lastName ? 'border-destructive' : ''}
            />
            {errors.lastName && (
              <p className="text-destructive text-xs">{t(errors.lastName)}</p>
            )}
          </div>
        </div>

        {/* Poste / Fonction */}
        <div className="space-y-1 mt-4">
          <label htmlFor="jobTitle" className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            {t('form.jobTitle')} <span className="text-destructive">*</span>
          </label>
          <select
            id="jobTitle"
            value={selectedJobTitle}
            onChange={(e) => {
              const title = e.target.value;
              setSelectedJobTitle(title);
              onUpdateUserInfo({ ...userInfo, jobTitle: title });
              setErrors((err) => ({ ...err, jobTitle: '' }));
              const isStrategique = STRATEGIC_TITLE.test(title);
              onSelectRole(isStrategique
                ? 'Stratégique: un responsable de service, chef de projet'
                : 'Tous les acteurs impliqués dans la collaboration');
            }}
            disabled={!userInfo.company}
            className={`flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
              errors.jobTitle ? 'border-destructive' : 'border-input'
            } ${!userInfo.company ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <option value="">
              {userInfo.company
                ? t('form.selectJob')
                : t('form.selectCompanyFirst')}
            </option>
            {filteredJobTitles.map((job, idx) => (
              <option key={`${job.title}-${idx}`} value={job.title}>
                {localizeJobTitle(job.title, lang)}
              </option>
            ))}
          </select>
          {errors.jobTitle && (
            <p className="text-destructive text-xs mt-1">{t(errors.jobTitle)}</p>
          )}

          {/* Option : poste non trouvé */}
          {userInfo.company && (
            <div className="mt-2">
              {!showCustomInput ? (
                <button
                  type="button"
                  onClick={() => setShowCustomInput(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  {t('form.jobNotListed')}
                </button>
              ) : (
                <div className="flex gap-2 mt-1">
                  <Input
                    placeholder={t('form.customJobPlaceholder')}
                    value={customJobTitle}
                    onChange={(e) => setCustomJobTitle(e.target.value)}
                    className="text-sm"
                  />
                  <Button
                    type="button"
                    size="sm"
                    disabled={!customJobTitle.trim()}
                    onClick={() => {
                      const trimmed = customJobTitle.trim();
                      const isStrategique = STRATEGIC_TITLE.test(trimmed);
                      const newJob: JobTitle = {
                        title: trimmed,
                        company: userInfo.company!,
                        role: isStrategique ? 'strategique' : 'operationnel',
                      };
                      setJobTitles((prev) => {
                        const updated = [...prev, newJob];
                        const custom = updated.filter(j => !INITIAL_jobTitles.some(i => i.title === j.title && i.company === j.company));
                        localStorage.setItem('customJobTitles', JSON.stringify(custom));
                        return updated;
                      });
                      setSelectedJobTitle(newJob.title);
                      onUpdateUserInfo({ ...userInfo, jobTitle: newJob.title });
                      onSelectRole(isStrategique
                        ? 'Stratégique: un responsable de service, chef de projet'
                        : 'Tous les acteurs impliqués dans la collaboration');
                      setErrors((err) => ({ ...err, jobTitle: '' }));
                      setCustomJobTitle('');
                      setShowCustomInput(false);
                    }}
                  >
                    {t('common.add')}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => { setShowCustomInput(false); setCustomJobTitle(''); }}
                  >
                    {t('common.cancel')}
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Section 2 : Sélection du rôle (hidden - auto-déterminé par le poste) ── */}
      <div className="hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roles.map((role) => {
            const config = roleConfig[role] || {
              label: role,
              description: '',
              icon: <Users className="w-6 h-6" />,
            };
            const isSelected = selectedRole === role;

            return (
              <Card
                key={role}
                className={`p-6 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'ring-2 ring-primary bg-primary/5 border-primary'
                    : 'hover:border-primary/50 hover:shadow-md'
                }`}
                onClick={() => {
                  onSelectRole(role);
                  setErrors((e) => ({ ...e, role: '' }));
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div
                      className={`p-3 rounded-lg ${
                        isSelected
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {config.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-lg">
                        {config.label}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {config.description}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 ml-2" />
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* ── Récapitulatif & Bouton de confirmation ── */}
      {isFormComplete && (
        <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg space-y-1">
          <p className="text-sm text-primary font-semibold">{t('form.summary')}</p>
          <p className="text-sm text-foreground">
            <span className="font-medium">{t('form.summaryCompany')}</span> {companyLabel(userInfo.company)}
          </p>
          <p className="text-sm text-foreground">
            <span className="font-medium">{t('form.summaryName')}</span> {userInfo.firstName} {userInfo.lastName}
          </p>
          <p className="text-sm text-foreground">
            <span className="font-medium">{t('form.summaryJob')}</span> {localizeJobTitle(selectedJobTitle, lang)}
          </p>
     
        </div>
      )}

      <Button
        onClick={handleConfirm}
        className="w-full"
        size="lg"
        disabled={!isFormComplete}
      >
        {t('form.start')}
      </Button>
    </div>
  );
}