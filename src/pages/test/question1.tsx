import { TestQuestion } from "@/components/test/test-question";

const Question1 = () => (
  <TestQuestion
    questionKey="q1"
    question="How do you identify?"
    options={[
      "Woman",
      "Man",
      "Non-binary",
      "Prefer not to say",
    ]}
    nextPath="/test/question2"
  />
);

export default Question1;

