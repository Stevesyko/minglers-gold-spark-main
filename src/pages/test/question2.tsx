import { TestQuestion } from "@/components/test/test-question";

const Question2 = () => (
  <TestQuestion
    questionKey="q2"
    question="Which match are you seeking?"
    options={[
      "Women",
      "Men",
      "All genders",
      "Open to discussion with concierge",
    ]}
    nextPath="/test/question3"
  />
);

export default Question2;

