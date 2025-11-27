import { TestQuestion } from "@/components/test/test-question";

const Question4 = () => (
  <TestQuestion
    questionKey="q4"
    question="Which values must a partner deeply share?"
    options={[
      "Faith & family traditions",
      "Career ambition & drive",
      "Creative passion & curiosity",
      "Wellness & mindful living",
    ]}
    nextPath="/test/question5"
  />
);

export default Question4;

