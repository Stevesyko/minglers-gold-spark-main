import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

type Answers = Record<string, string>;

type TestContextValue = {
  answers: Answers;
  setAnswer: (question: string, value: string) => void;
  resetAnswers: () => void;
};

const TestContext = createContext<TestContextValue | undefined>(undefined);

export const TestProvider = ({ children }: { children: ReactNode }) => {
  const [answers, setAnswers] = useState<Answers>({});

  const setAnswer = (question: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [question]: value }));
  };

  const resetAnswers = () => setAnswers({});

  return (
    <TestContext.Provider value={{ answers, setAnswer, resetAnswers }}>
      {children}
    </TestContext.Provider>
  );
};

export const useTest = () => {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error("useTest must be used within TestProvider");
  }
  return context;
};

