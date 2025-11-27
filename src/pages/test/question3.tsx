import { TestQuestion } from "@/components/test/test-question";

const Question3 = () => (
  <TestQuestion
    questionKey="q3"
    question="What communication style resonates most with you?"
    options={[
      "Daily messages / quick updates",
      "Thoughtful long-form conversations",
      "Quality time in person over texting",
      "Mix of both depending on schedule",
    ]}
    nextPath="/test/question4"
  />
);

export default Question3;

