
export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Module {
  id: string;
  title: string;
  infographicDescription: string;
  preQuiz: Question[];
  postQuiz: Question[];
  videoUrl: string;
  pptUrl: string;
  handbookContent: string;
  duration: string;
}

export interface Department {
  id: string;
  name: string;
  icon: string;
  modules: Module[];
}

export type ViewState = 'dashboard' | 'module';
