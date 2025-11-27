import { TestQuestion } from "@/components/test/test-question";

const Question5 = () => (
  <TestQuestion
    questionKey="q5"
    question="Describe your ideal date energy."
    options={[
      "Private chef or luxury dining",
      "Art openings & cultural nights",
      "Outdoor adventure or travel",
      "Cozy speakeasy conversations",
    ]}
    nextPath="/test/question6"
  />
);

export default Question5;

