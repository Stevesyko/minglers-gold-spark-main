import { TestQuestion } from "@/components/test/test-question";

const Question6 = () => (
  <TestQuestion
    questionKey="q6"
    question="What is your preferred timeline for exclusivity?"
    options={[
      "Within the first month",
      "After completing compatibility checks",
      "We’ll know when the chemistry aligns",
      "No timeline—let it unfold organically",
    ]}
    nextPath="/test/question7"
  />
);

export default Question6;

