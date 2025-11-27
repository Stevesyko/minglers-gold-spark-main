import { TestQuestion } from "@/components/test/test-question";

const Question7 = () => (
  <TestQuestion
    questionKey="q7"
    question="When challenges arise, how do you prefer to resolve them?"
    options={[
      "Discuss immediately and directly",
      "Reflect individually then regroup",
      "Bring in guidance (coach/therapist)",
      "Collaborative workshops / retreats",
    ]}
    nextPath="/test/submit"
  />
);

export default Question7;

