export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  GUIDE = 'GUIDE',
  ASSISTANT = 'ASSISTANT',
  QUIZ = 'QUIZ'
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  content: string;
  example?: string;
  iconName: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum OfficialDocType {
  OFICIO = 'Ofício',
  MEMORANDO = 'Memorando',
  EMAIL = 'E-mail',
  ATA = 'Ata',
  RELATORIO = 'Relatório'
}