import { useState, useCallback, useMemo } from 'react';
import questionsData from '@/data/questionnaire.json';
import { useLanguage } from '@/contexts/LanguageContext';

export interface Question {
  dimension: string;
  indicator: string;
  question: string;
  options: string[];
  role: string;
  skipNextIf?: number[];
  skipExempt?: boolean;
  lockOnSkip?: boolean;
  // Question conservée dans le fichier mais masquée (équivalent d'un commentaire)
  hidden?: boolean;
  // Question affichée seulement si la réponse à un autre indicateur de la même dimension
  // fait partie de `options` (index des réponses) ; sinon elle est masquée et remplie automatiquement
  showIf?: { indicator: string; options: number[] };
}

export interface Answer {
  dimension: string;
  indicator: string;
  question: string;
  selectedOption: number;
  selectedText: string;
}

export interface UserInfo {
  company: 'Company A' | 'Company B' | null;
  firstName: string;
  lastName: string;
  jobTitle: string;
}

export interface QuestionnaireState {
  selectedRole: string | null;
  answers: Answer[];
  currentDimensionIndex: number;
  userInfo: UserInfo;
}

// Processus « Suivi de production » : dimensions masquées pour tout le monde
const GLOBALLY_EXCLUDED_DIMENSIONS = new Set([
  // Masquée (conservée dans questionnaire.json) : remplacée par la nouvelle version de « Gestion des connaissances »
  'Ingénierie des connaissances',
]);

// Dimensions posées uniquement à certains postes (quel que soit leur rôle stratégique/opérationnel)
const JOB_RESTRICTED_DIMENSIONS = new Set(['Marché/technologie', 'Coûts / Finances']);
const JOBS_WITH_MARKET_AND_COSTS = new Set([
  "Responsable d'achat",
  'Chef de projet',
  "Chargé d'affaires",
  'Responsable de production',
]);

// Indicateurs masqués selon l'entreprise du participant (« dimension|indicateur »)
// Company A (Prodeval) fournit les données produit à Company B (Aventech) : pas de question « Mode d'accès »
const COMPANY_EXCLUDED_INDICATORS: Record<string, string[]> = {
  'Company A': ["Données de produits|Mode d'accès"],
};

// Dimensions masquées selon le poste du participant
const JOB_EXCLUDED_DIMENSIONS: Record<string, string[]> = {
  'Contrôleur FAT Élec': ['Données de produits'],
  'Contrôleur FAT Méca': ['Données de produits'],
  'Contrôleur Méca': ['Données de produits'],
};

export function useQuestionnaire() {
  const { lang } = useLanguage();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentDimensionIndex, setCurrentDimensionIndex] = useState(0);
  const [userInfo, setUserInfo] = useState<UserInfo>({
    company: null,
    firstName: '',
    jobTitle: '',
    lastName: '',
  });

  // Get unique roles from questions
  const roles = useMemo(() => {
    const uniqueRoles = new Set<string>();
    questionsData.forEach((q: Question) => {
      uniqueRoles.add(q.role);
    });
    return Array.from(uniqueRoles).sort();
  }, []);

  // Filter questions based on selected role, job title, company and excluded dimensions
  const filteredQuestions = useMemo(() => {
    if (!selectedRole) return [];
    return questionsData.filter((q: Question) => {
      if (q.hidden || GLOBALLY_EXCLUDED_DIMENSIONS.has(q.dimension)) return false;
      if (
        userInfo.company &&
        COMPANY_EXCLUDED_INDICATORS[userInfo.company]?.includes(`${q.dimension}|${q.indicator}`)
      ) {
        return false;
      }
      if (JOB_EXCLUDED_DIMENSIONS[userInfo.jobTitle]?.includes(q.dimension)) return false;
      if (JOB_RESTRICTED_DIMENSIONS.has(q.dimension)) {
        return JOBS_WITH_MARKET_AND_COSTS.has(userInfo.jobTitle);
      }
      return (
        q.role === selectedRole ||
        q.role === 'Tous les acteurs impliqués dans la collaboration'
      );
    });
  }, [selectedRole, userInfo.jobTitle, userInfo.company]);

  // Get unique dimensions from filtered questions
  const dimensions = useMemo(() => {
    const uniqueDimensions = new Map<string, Question[]>();
    filteredQuestions.forEach((q: Question) => {
      if (!uniqueDimensions.has(q.dimension)) {
        uniqueDimensions.set(q.dimension, []);
      }
      uniqueDimensions.get(q.dimension)!.push(q);
    });
    return Array.from(uniqueDimensions.entries());
  }, [filteredQuestions]);

  // Get current dimension questions
  const currentDimensionQuestions = useMemo(() => {
    if (dimensions.length === 0 || currentDimensionIndex >= dimensions.length) {
      return [];
    }
    return dimensions[currentDimensionIndex][1];
  }, [dimensions, currentDimensionIndex]);

  const currentDimensionName = useMemo(() => {
    if (dimensions.length === 0 || currentDimensionIndex >= dimensions.length) {
      return '';
    }
    return dimensions[currentDimensionIndex][0];
  }, [dimensions, currentDimensionIndex]);

  // Answer a question
  const answerQuestion = useCallback(
    (
      dimension: string,
      indicator: string,
      question: string,
      selectedOption: number,
      selectedText: string
    ) => {
      setAnswers((prev) => {
        const existingIndex = prev.findIndex(
          (a) =>
            a.dimension === dimension &&
            a.indicator === indicator &&
            a.question === question
        );

        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            dimension,
            indicator,
            question,
            selectedOption,
            selectedText,
          };
          return updated;
        } else {
          return [
            ...prev,
            {
              dimension,
              indicator,
              question,
              selectedOption,
              selectedText,
            },
          ];
        }
      });
    },
    []
  );

  // Get answer for a specific question
  const getAnswer = useCallback(
    (dimension: string, indicator: string, question: string) => {
      return answers.find(
        (a) =>
          a.dimension === dimension &&
          a.indicator === indicator &&
          a.question === question
      );
    },
    [answers]
  );

  // Calculate progress
  const progress = useMemo(() => {
    if (filteredQuestions.length === 0) return 0;
    return Math.round((answers.length / filteredQuestions.length) * 100);
  }, [answers, filteredQuestions]);

  // Get dimension progress
  const getDimensionProgress = useCallback(
    (dimensionName: string) => {
      const dimensionQuestions = filteredQuestions.filter(
        (q: Question) => q.dimension === dimensionName
      );
      if (dimensionQuestions.length === 0) return 0;

      const answeredCount = answers.filter(
        (a) => a.dimension === dimensionName
      ).length;
      return Math.round((answeredCount / dimensionQuestions.length) * 100);
    },
    [answers, filteredQuestions]
  );

  // Check if a question should be skipped because the previous question triggers skipNextIf
  const isQuestionSkipped = useCallback(
    (question: Question) => {
      const allFiltered = filteredQuestions as Question[];
      const idx = allFiltered.findIndex(
        (q) => q.dimension === question.dimension && q.indicator === question.indicator && q.question === question.question
      );
      if (idx <= 0) return false;
      if (question.showIf) {
        const cond = question.showIf;
        const condAnswer = answers.find(
          (a) => a.dimension === question.dimension && a.indicator === cond.indicator
        );
        if (condAnswer && !cond.options.includes(condAnswer.selectedOption)) return true;
      }
      const prevQ = allFiltered[idx - 1];
      if (!prevQ.skipNextIf) return false;
      const prevAnswer = answers.find(
        (a) => a.dimension === prevQ.dimension && a.indicator === prevQ.indicator && a.question === prevQ.question
      );
      if (!prevAnswer) return false;
      return prevQ.skipNextIf.includes(prevAnswer.selectedOption);
    },
    [filteredQuestions, answers]
  );

  // Remove answers for specific questions (used for skip logic)
  const removeAnswersForQuestions = useCallback((questions: Question[]) => {
    setAnswers((prev) =>
      prev.filter(
        (a) =>
          !questions.some(
            (q) =>
              q.dimension === a.dimension &&
              q.indicator === a.indicator &&
              q.question === a.question
          )
      )
    );
  }, []);

  // Reset questionnaire
  const reset = useCallback(() => {
    setSelectedRole(null);
    setAnswers([]);
    setCurrentDimensionIndex(0);
    setUserInfo({ company: null, firstName: '', lastName: '', jobTitle: '' });
  }, []);

  // Export answers as JSON
  const exportAnswers = useCallback(() => {
    return JSON.stringify(
      {
        metadata: {
          company: userInfo.company,
          firstName: userInfo.firstName,
          lastName: userInfo.lastName,
          role: selectedRole,
          language: lang,
          totalQuestions: filteredQuestions.length,
          answeredQuestions: answers.length,
          completionPercentage: progress,
          exportDate: new Date().toISOString(),
        },
        answers: answers.map((answer) => ({
          dimension: answer.dimension,
          indicator: answer.indicator,
          question: answer.question,
          selectedOption: answer.selectedOption,
          selectedText: answer.selectedText,
        })),
      },
      null,
      2
    );
  }, [selectedRole, filteredQuestions.length, answers, progress, userInfo, lang]);

  return {
    selectedRole,
    setSelectedRole,
    userInfo,
    setUserInfo,
    answers,
    answerQuestion,
    getAnswer,
    roles,
    filteredQuestions,
    dimensions,
    currentDimensionIndex,
    setCurrentDimensionIndex,
    currentDimensionQuestions,
    currentDimensionName,
    progress,
    getDimensionProgress,
    reset,
    exportAnswers,
    removeAnswersForQuestions,
    isQuestionSkipped,
  };
}