export interface Choices{
  id: number;
  text: string;
  is_correct: boolean;
}

export interface Props {
  question: string;
  questionId: number;
  choices: Choices[];
  checking: boolean;
  onCheck: () => void;
  onNext: () => void;
  onAnswer: (answer: any) => void;
  setRightAnswer : (answer: number) => void;
  setWrongAnswer : (answer: number) => void;
  arrayAnswerId: number;
  totalNum: number;
  num: number;
  checkHide: boolean;
  setCheckHide: (value: boolean) => void;
  selectedValue: string;
  setSelectedValue: (value: string) => void;
}

export interface QuizQuestion{
  id: number
  text: string,
  question_answer: Choices[],
  points: number,
  time_to_answer: number
}

export interface ShowAnswerProps {
  num: number
  totalNum: number
  rightAnswer : number
  wrongAnswer: number
  // setWrongAnswer: () => {}
  // setRightAnswer: () => {}
}

export interface QuizStartInterface{
  setTab: (value : number) => void;
  handleNavigationButton: () => void;
  quizTitle?: string;
  quizId?: number;
}

export interface arrayAnswer{
    id: number;
    text: string;
    is_correct: boolean;
}

export interface QuizQuestionInterface{
  setTab: (value : number) => void;
  handleNavigationButton: () => void;
  question: string;
  questionId: number;
  choices: Choices[];
  num: number;
  setNum: (value : number) => void;
  totalNum: number;
  handleResultQuiz: () => void;
  numberOfQuestions: number;
  arrayAnswer: arrayAnswer[];
  arrayAnswerId: number;
  setArrayAnswer: (value: {}) => void;
}

export interface ResultObject{
  points_earned: number,
  total_correct: number;
  total_incorrect : number;
  total_questions: number;
}

export interface QuizResutInterface{
  setTab: (value : number) => void;
  handleNavigationButton: () => void;
  points_earned: number;
  total_correct: number;
  total_incorrect : number;
  total_questions: number;
  handlePlayAgainButton: () => void;
  correctAnswer: number;
  wrongAnswer: number;
}

export interface QuizCertificateInterface{
  setTab: (value: number) => void;
  handleNavigationButton : () => void;
}

export interface Choices{
  id: number;
  text: string;
  is_correct: boolean;
}

export interface QuizQuestion{
  id: number
  text: string,
  question_answer: Choices[],
  points: number,
  time_to_answer: number,
}

export interface QuizInterface{
  quiz_id?: number;
}

export interface Quiz{
  id?: number;
  title?: string,
  quiz_duration?: number,
  total_points?: number,
  quiz_question : QuizQuestion[]
  setTab: (value : number) => void;
  handleNavigationButton: () => void;
}

export interface PostStartData{
  session_id : number;
  quiz : Quiz
}

export interface CardProps {
  title?: string;
  children?: React.ReactNode;
}
