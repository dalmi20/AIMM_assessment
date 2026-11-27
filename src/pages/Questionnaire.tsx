import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useQuestionnaire } from '@/hooks/useQuestionnaire';
import { RoleSelector } from '@/components/RoleSelector';
import { QuestionCard } from '@/components/QuestionCard';
import { DimensionNav } from '@/components/DimensionNav';
import { LanguageSwitch } from '@/components/LanguageSwitch';
import { useLanguage } from '@/contexts/LanguageContext';
import { DIMENSION_DEFINITIONS, DIMENSION_GLOSSARY } from '@/data/dimensionContent';
import { localizeDimension, localizeJobTitle, localizeQuestion } from '@/lib/localize';
import {
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Menu,
  AlertCircle,
  CheckCircle2,
  Mail,
  BookOpen,
} from 'lucide-react';
import { generatePDF } from '@/lib/pdfExport';
import { COMPANY_NAMES, companyLabel } from '@/lib/utils';
import { uploadJsonToDrive } from '@/lib/googleDrive';

export default function Questionnaire() {
  const {
    selectedRole,
    setSelectedRole,
    userInfo,
    setUserInfo,
    answers,
    answerQuestion,
    getAnswer,
    roles,
    dimensions,
    currentDimensionIndex,
    setCurrentDimensionIndex,
    currentDimensionQuestions,
    currentDimensionName,
    progress,
    getDimensionProgress,
    reset,
    exportAnswers,
    filteredQuestions,
    removeAnswersForQuestions,
    isQuestionSkipped,
  } = useQuestionnaire();
  const { lang, t } = useLanguage();

  // Whether the user has confirmed their info & role and entered the questionnaire
  const [questionnaireStarted, setQuestionnaireStarted] = useState(false);
  const [showDimensionGlossary, setShowDimensionGlossary] = useState(true);
  const [showResetDialog, setShowResetDialog] = useState(false);

  const [showSidebar, setShowSidebar] = useState(false);
  const [navigationError, setNavigationError] = useState(false);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  // Open glossary panel and scroll to top when navigating to a new dimension
  useEffect(() => {
    setShowDimensionGlossary(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentDimensionIndex]);

  // Couleurs du site selon l'entreprise : vert pour Company A (Prodeval), rouge clair pour Company B (Aventech)
  useEffect(() => {
    const root = document.documentElement;
    if (userInfo.company) root.dataset.company = userInfo.company;
    else delete root.dataset.company;
  }, [userInfo.company]);

  // Reset sidebar on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setShowSidebar(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Vérifier si la dimension actuelle est complète
  const isCurrentDimensionComplete = () => {
    if (currentDimensionQuestions.length === 0) return true;
    
    const answeredInCurrentDimension = answers.filter(
      (a) => a.dimension === currentDimensionName
    ).length;
    
    return answeredInCurrentDimension === currentDimensionQuestions.length;
  };

  // Vérifier si le questionnaire est complètement rempli
  const isQuestionnaireComplete = progress === 100 && answers.length === filteredQuestions.length;


  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSendByEmail = async () => {
    const safeName = `${userInfo.lastName || 'export'}_${userInfo.firstName || ''}`.replace(/\s+/g, '_');
    const date = new Date().toISOString().split('T')[0];
    const exportData = { userInfo, role: selectedRole || '', answers, totalQuestions: filteredQuestions.length, completionPercentage: progress };

    setIsSending(true);
    setSendStatus('idle');

    try {
      const jsonData = exportAnswers();
      generatePDF(exportData, lang);

      await uploadJsonToDrive(
        `questionnaire-${safeName}-${date}`,
        jsonData
      );

      setSendStatus('success');
    } catch (err: any) {
      console.error('Submit error:', err);
      setSendStatus('error');
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    reset();
    setQuestionnaireStarted(false);
    setShowResetDialog(false);
    setNavigationError(false);
  };

  const handleChangeRole = () => {
    setSelectedRole(null);
    setQuestionnaireStarted(false);
    setNavigationError(false);
  };

  const handleNavigateToPrevious = () => {
    setNavigationError(false);
    setActiveQuestionIndex(0);
    setCurrentDimensionIndex(Math.max(0, currentDimensionIndex - 1));
  };

  const handleNavigateToNext = () => {
    if (!isCurrentDimensionComplete()) {
      setNavigationError(true);
      return;
    }
    setNavigationError(false);
    setActiveQuestionIndex(0);
    setCurrentDimensionIndex(
      Math.min(dimensions.length - 1, currentDimensionIndex + 1)
    );
  };

  // Show role selector if questionnaire not yet started
  if (!questionnaireStarted) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="mb-12 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                {t('app.title')}
              </h1>
              <p className="text-lg text-muted-foreground">
                {t('app.subtitle')}
              </p>
            </div>
            <LanguageSwitch />
          </div>

          <RoleSelector
            roles={roles}
            selectedRole={selectedRole}
            onSelectRole={setSelectedRole}
            userInfo={userInfo}
            onUpdateUserInfo={setUserInfo}
            onConfirm={() => { setQuestionnaireStarted(true); }}
          />
        </div>
      </div>
    );
  }

  const glossary = DIMENSION_GLOSSARY[lang][currentDimensionName];
  const dimensionDefinition = DIMENSION_DEFINITIONS[lang][currentDimensionName];
  const answeredInCurrentDimension = answers.filter(
    (a) => a.dimension === currentDimensionName
  ).length;

  const partnerCompany = COMPANY_NAMES[userInfo.company === 'Company A' ? 'Company B' : 'Company A'];
  const userCompany = userInfo.company ? COMPANY_NAMES[userInfo.company] : '';
  const resolveQuestion = (text: string) =>
    text.replace(/\{PARTNER\}/g, partnerCompany).replace(/\{COMPANY\}/g, userCompany);

  // Show questionnaire
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="lg:hidden p-2 hover:bg-muted rounded-lg"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {t('header.title')}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {t('app.subtitle')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-foreground">
                {t('header.completed', { percent: progress })}
              </span>
              <LanguageSwitch />
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div
            className={`${
              showSidebar ? 'block' : 'hidden'
            } lg:block lg:col-span-1`}
          >
            <div className="sticky top-24 space-y-6 max-h-[calc(100vh-7rem)] overflow-y-auto pr-1">
              {/* User Info Card */}
              <Card className="p-4 bg-primary/5 border-primary/20 space-y-2">
                <p className="text-xs font-semibold text-primary uppercase mb-1">
                  {t('sidebar.participant')}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {userInfo.firstName} {userInfo.lastName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {companyLabel(userInfo.company)}
                </p>
                <Separator />
                <p className="text-xs font-semibold text-primary uppercase">
                  {t('sidebar.jobTitle')}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {userInfo.jobTitle ? localizeJobTitle(userInfo.jobTitle, lang) : '—'}
                </p>
              </Card>

              {/* Dimensions Navigation */}
              <DimensionNav
                dimensions={dimensions}
                currentDimensionIndex={currentDimensionIndex}
                onSelectDimension={setCurrentDimensionIndex}
                getDimensionProgress={getDimensionProgress}
              />

              {/* Action Buttons */}
              <div className="space-y-2 pt-4 border-t border-border">
                <Button
                  onClick={() => setShowResetDialog(true)}
                  variant="outline"
                  className="w-full gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t('actions.reset')}
                </Button>
                <Button
                  onClick={handleChangeRole}
                  variant="ghost"
                  className="w-full"
                >
                  {t('actions.changeRole')}
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Dimension Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h2 className="text-3xl font-bold text-foreground">
                  {localizeDimension(currentDimensionName, lang)}
                </h2>
                {isCurrentDimensionComplete() && (
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 flex-shrink-0" />
                )}
                {glossary?.length > 0 && (
                  <button
                    onClick={() => setShowDimensionGlossary(v => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-700 bg-violet-50 border border-violet-200 px-2.5 py-1 rounded-full hover:bg-violet-100 transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {showDimensionGlossary ? t('glossary.hide') : t('glossary.show')}
                  </button>
                )}
              </div>
              {showDimensionGlossary && glossary && (
                <div className="mt-3 p-4 bg-violet-50 border border-violet-200 rounded-lg space-y-3">
                  {glossary.map(({ term, definition }) => (
                    <div key={term} className="border-l-4 border-violet-400 pl-3">
                      <p className="text-sm font-semibold text-foreground">{term}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">{definition}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dimension Definition Card */}
            {dimensionDefinition && (
              <Card className="mb-6 p-5 bg-brand-50/60 border-brand-200">
                <p className="text-xs font-semibold text-brand-800 uppercase tracking-wide mb-1">
                  {t('dimension.definition')}
                </p>
                <p className="text-sm text-brand-800">
                  {dimensionDefinition}
                </p>
              </Card>
            )}

            {/* Questions */}
            {(() => {
              const firstQuestion = currentDimensionQuestions[0];
              const firstAnswer = firstQuestion
                ? getAnswer(firstQuestion.dimension, firstQuestion.indicator, firstQuestion.question)
                : undefined;
              const firstAnsweredOption = firstAnswer?.selectedOption;
              const isCultureDimension = currentDimensionName === 'Culture et valeurs Organisationnels';
              const NO_SKIP_DIMENSIONS = ['Définition des processus métiers', 'Compétences', 'Engagement', 'Données de produits', 'Coûts / Finances'];
              const isSkipExemptDimension = NO_SKIP_DIMENSIONS.includes(currentDimensionName);
              const HORS_PERIMETRE_SKIP_DIMS = ['Contrat de partenariat'];
              const isHorsPerimetreSkipDimension = HORS_PERIMETRE_SKIP_DIMS.includes(currentDimensionName);
              const isFirstOptionSelected = firstAnsweredOption === 0;
              const isHorsPerimetreSelected = firstQuestion !== undefined && firstAnsweredOption === firstQuestion.options.length - 1;
              const remainingQuestions = currentDimensionQuestions.slice(1).filter(q => !q.skipExempt);

              const shouldHideRemaining =
                (!isCultureDimension && !isSkipExemptDimension && isFirstOptionSelected) ||
                (isHorsPerimetreSkipDimension && isHorsPerimetreSelected);

              const visibleQuestions = shouldHideRemaining
                ? [firstQuestion, ...currentDimensionQuestions.slice(1).filter(q => q.skipExempt)]
                : currentDimensionQuestions;

              return (
                <div className="space-y-6 mb-8">
                  {visibleQuestions.map((question, index) => {
                    const answer = getAnswer(
                      question.dimension,
                      question.indicator,
                      question.question
                    );

                    const prevQuestion = visibleQuestions[index - 1];
                    const prevAnswer = prevQuestion
                      ? getAnswer(prevQuestion.dimension, prevQuestion.indicator, prevQuestion.question)
                      : undefined;

                    const isLocked = index > 0 && prevAnswer === undefined;

                    if (isQuestionSkipped(question)) return null;

                    // Affichage traduit ; les réponses restent indexées sur le texte français
                    const display = localizeQuestion(question, lang);

                    return (
                      <QuestionCard
                        key={index}
                        dimension={display.dimension}
                        indicator={display.indicator}
                        question={resolveQuestion(display.question)}
                        options={display.options.map(resolveQuestion)}
                        selectedOption={answer?.selectedOption}
                        isActive={index === activeQuestionIndex}
                        isLocked={isLocked}
                        onSelectOption={(optionIndex) => {
                          answerQuestion(
                            question.dimension,
                            question.indicator,
                            question.question,
                            optionIndex,
                            question.options[optionIndex]
                          );
                          setNavigationError(false);

                          // Skip logic général (option 0 sur Q1)
                          if (index === 0 && !isCultureDimension && !isSkipExemptDimension) {
                            if (optionIndex === 0) {
                              remainingQuestions.forEach((q) => {
                                answerQuestion(q.dimension, q.indicator, q.question, 0, q.options[0]);
                              });
                            } else if (!isHorsPerimetreSkipDimension) {
                              removeAnswersForQuestions(remainingQuestions);
                            }
                          }
                          // Skip logic "Hors de mon périmètre" sur Q1
                          if (index === 0 && isHorsPerimetreSkipDimension) {
                            const lastOptionIndex = question.options.length - 1;
                            if (optionIndex === lastOptionIndex) {
                              remainingQuestions.forEach((q) => {
                                answerQuestion(q.dimension, q.indicator, q.question, q.options.length - 1, q.options[q.options.length - 1]);
                              });
                            } else {
                              removeAnswersForQuestions(remainingQuestions);
                            }
                          }

                          // showIf : questions de la dimension qui dépendent de cette réponse
                          currentDimensionQuestions
                            .filter((q) => q.showIf?.indicator === question.indicator)
                            .forEach((q) => {
                              const allowed = q.showIf!.options;
                              if (allowed.includes(optionIndex)) {
                                // Condition remplie : on efface seulement une réponse remplie automatiquement
                                const prev = getAnswer(q.dimension, q.indicator, q.question);
                                const prevAllowed = getAnswer(question.dimension, question.indicator, question.question);
                                if (prev && prevAllowed && !allowed.includes(prevAllowed.selectedOption)) {
                                  removeAnswersForQuestions([q]);
                                }
                              } else {
                                // Condition non remplie : « Hors de mon périmètre » suit, sinon première option
                                const isHorsPerimetre = optionIndex === question.options.length - 1;
                                const auto = isHorsPerimetre ? q.options.length - 1 : 0;
                                answerQuestion(q.dimension, q.indicator, q.question, auto, q.options[auto]);
                              }
                            });

                          // skipNextIf logic
                          if (question.skipNextIf) {
                            const nextQ = currentDimensionQuestions[index + 1];
                            if (nextQ) {
                              if (question.skipNextIf.includes(optionIndex)) {
                                answerQuestion(nextQ.dimension, nextQ.indicator, nextQ.question, 0, nextQ.options[0]);
                              } else {
                                removeAnswersForQuestions([nextQ]);
                              }
                            }
                          }

                          setTimeout(() => {
                            if (index < visibleQuestions.length - 1) {
                              setActiveQuestionIndex(index + 1);
                            }
                            // Auto-submit quand la dernière question du dernier attribut est répondue
                            const isLastDimension = currentDimensionIndex === dimensions.length - 1;
                            const isLastQuestion = index === visibleQuestions.length - 1;
                            if (isLastDimension && isLastQuestion && sendStatus === 'idle' && !isSending) {
                              handleSendByEmail();
                            }
                          }, 300);
                        }}
                      />
                    );
                  })}

                </div>
              );
            })()}

            {/* Navigation Error Alert */}
            {navigationError && (
              <Card className="mb-6 p-4 bg-red-50 border border-red-200">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700 font-medium">
                    {t('nav.incomplete', {
                      answered: answeredInCurrentDimension,
                      total: currentDimensionQuestions.length,
                    })}
                  </p>
                </div>
              </Card>
            )}

            {/* Navigation — masquée quand le questionnaire est complété */}
            {!isQuestionnaireComplete && (
              <div className="flex items-center justify-between pt-8 border-t border-border">
                <Button
                  onClick={handleNavigateToPrevious}
                  disabled={currentDimensionIndex === 0}
                  variant="outline"
                  className="gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {t('nav.previous')}
                </Button>

                <div className="text-sm text-muted-foreground">
                  {t('nav.position', { current: currentDimensionIndex + 1, total: dimensions.length })}
                </div>

                <Button
                  onClick={handleNavigateToNext}
                  disabled={currentDimensionIndex === dimensions.length - 1}
                  className="gap-2"
                  variant={!isCurrentDimensionComplete() ? 'destructive' : 'default'}
                >
                  {t('nav.next')}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}

            {/* Completion Message */}
            {isQuestionnaireComplete && (
              <Card className="mt-8 p-6 bg-emerald-50 border-emerald-200">
                <h3 className="text-lg font-semibold text-emerald-900 mb-2">
                  {t('done.title')}
                </h3>
                <p className="text-emerald-800 mb-4">
                  {t('done.thanks')}
                </p>

                <Button
                  onClick={handleSendByEmail}
                  disabled={isSending}
                  className="w-full gap-2 bg-brand-800 hover:bg-brand-600 text-white"
                  size="lg"
                >
                  <Mail className="w-5 h-5" />
                  {isSending ? t('done.sending') : t('done.submit')}
                </Button>

                {sendStatus === 'success' && (
                  <p className="text-sm text-emerald-700 text-center mt-3">{t('done.success')}</p>
                )}
                {sendStatus === 'error' && (
                  <p className="text-sm text-red-600 text-center mt-3">{t('done.error')}</p>
                )}
              </Card>
            )}
          </div>
        </div>
      </div>


      {/* Reset Dialog */}
      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogTitle>{t('reset.title')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('reset.description')}
          </AlertDialogDescription>
          <div className="flex justify-end gap-2">
            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleReset} className="bg-destructive">
              {t('actions.reset')}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}