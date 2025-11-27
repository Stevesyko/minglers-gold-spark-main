import { BrandButton } from "@/components/ui/brand-button";
import { BrandCard } from "@/components/ui/brand-card";
import { useTest } from "@/context/TestContext";
import { useNavigate, Link } from "react-router-dom";

const SubmitPage = () => {
  const { answers, resetAnswers } = useTest();
  const navigate = useNavigate();

  const handleSubmit = () => {
    navigate("/dashboard/profile");
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4 py-12 text-white">
      <div className="max-w-3xl w-full space-y-8 text-center">
        <div>
          <p className="text-xs tracking-[0.5em] text-gold uppercase">
            Assessment Complete
          </p>
          <h2 className="text-3xl font-serif mt-3">
            Here&apos;s your compatibility snapshot
          </h2>
          <p className="text-white/70 mt-2">
            Review your responses before entering the dashboard. You can always
            refine them later in your profile preferences.
          </p>
        </div>
        <BrandCard className="text-left">
          <div className="space-y-4">
            {Object.entries(answers).map(([key, value]) => (
              <div key={key} className="border border-white/5 rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/50">
                  Question {key.replace("q", "")}
                </p>
                <p className="mt-2 text-lg text-white">{value}</p>
              </div>
            ))}
            {Object.keys(answers).length === 0 && (
              <p className="text-white/60">
                No responses captured yet.{" "}
                <Link to="/test/question1" className="text-gold underline">
                  Start over
                </Link>
              </p>
            )}
          </div>
        </BrandCard>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <BrandButton
            variant="outline"
            onClick={() => {
              resetAnswers();
              navigate("/test/question1");
            }}
          >
            Retake Assessment
          </BrandButton>
          <BrandButton onClick={handleSubmit}>Submit &amp; Continue</BrandButton>
        </div>
      </div>
    </div>
  );
};

export default SubmitPage;

