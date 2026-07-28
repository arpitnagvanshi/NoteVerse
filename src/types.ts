export type Board = 'CBSE' | 'ICSE' | 'State Board';
export type ClassLevel = 'Class 6' | 'Class 7' | 'Class 8' | 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12';
export type CompetitiveExam = 'None' | 'JEE Main/Adv' | 'NEET' | 'CUET' | 'Olympiad' | 'NDA';

export type LearningStyle = 'Detailed Notes' | 'Short Revision' | 'Hinglish Mix' | 'Handwritten Style' | 'Visual & Diagrams';

export type Subject = 
  | 'Physics' 
  | 'Chemistry' 
  | 'Biology' 
  | 'Mathematics' 
  | 'Science' 
  | 'Social Science' 
  | 'Computer Science' 
  | 'English Literature';

export interface Formula {
  id: string;
  name: string;
  expression: string;
  explanation: string;
  level: 'Basic' | 'Intermediate' | 'Advanced' | 'Competitive';
  variables: { symbol: string; meaning: string; unit?: string }[];
}

export interface DerivationStep {
  stepNumber: number;
  description: string;
  mathExpression: string;
}

export interface Derivation {
  title: string;
  objective: string;
  steps: DerivationStep[];
  finalResult: string;
}

export interface NumericalExample {
  id: string;
  question: string;
  givenData: string[];
  formulaUsed: string;
  stepByStepSolution: string[];
  finalAnswer: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Exam level';
}

export interface TopicComparison {
  topicA: string;
  topicB: string;
  comparisonPoints: { feature: string; valA: string; valB: string }[];
}

export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  pyqTag?: string; // e.g., "CBSE 2023 3-Marks"
}

export interface Citation {
  sourceName: string; // e.g. "NCERT Class 12 Physics Chapter 3, Pg 98"
  verified: boolean;
  edition: string;
}

export interface MindMapNode {
  id: string;
  label: string;
  color?: string;
  description?: string;
  children?: MindMapNode[];
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  subject: Subject;
  chapterId: string;
  difficultyScore: number; // 1-5
  lastRevised?: string;
  nextRevisionDate?: string;
}

export interface PYQItem {
  id: string;
  year: number;
  board: Board;
  marks: number;
  question: string;
  solution: string;
  frequency: 'High' | 'Very High' | 'Expected 2026';
  probabilityPercentage: number;
}

export interface ChapterNote {
  id: string;
  subject: Subject;
  classLevel: ClassLevel;
  board: Board;
  chapterNumber: number;
  chapterTitle: string;
  summary: string;
  learningStyle: LearningStyle;
  sections: {
    id: string;
    title: string;
    content: string; // Markdown or rich formatted text
    diagramPrompt?: string;
    diagramSvg?: string;
    keyPoints: string[];
  }[];
  formulas: Formula[];
  derivations: Derivation[];
  numericals: NumericalExample[];
  comparisons: TopicComparison[];
  mcqs: MCQ[];
  pyqs: PYQItem[];
  mindMap: MindMapNode;
  citations: Citation[];
  model3DType?: 'molecule' | 'circuit' | 'organ' | 'optics' | 'geometry';
  model3DData?: any;
  progress: number; // 0 to 100%
  completed: boolean;
}

export interface StudyPlanDay {
  day: string;
  date: string;
  tasks: {
    id: string;
    subject: Subject;
    chapterTitle: string;
    type: 'Revision' | 'PYQ Practice' | 'Full Chapter' | 'Formula Drill';
    durationMinutes: number;
    completed: boolean;
  }[];
}

export interface WeakTopic {
  topic: string;
  subject: Subject;
  accuracy: number; // percentage
  recommendedAction: string;
}

export interface UserProfile {
  name: string;
  classLevel: ClassLevel;
  board: Board;
  competitiveExam: CompetitiveExam;
  learningStyle: LearningStyle;
  streakDays: number;
  studyTimeTodayMinutes: number;
  weeklyGoalHours: number;
  weeklyProgressHours: number;
  language: 'English' | 'Hindi' | 'Hinglish';
  offlineSyncEnabled: boolean;
  portalRole: 'Student' | 'Teacher' | 'Parent';
}

export interface DoubtMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  imageUri?: string;
  timestamp: string;
  stepByStepSolution?: {
    concept: string;
    formula?: string;
    steps: string[];
    finalAnswer: string;
  };
}
