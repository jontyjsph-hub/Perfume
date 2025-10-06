import { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: 'What time of day do you prefer to wear perfume?',
    options: ['Morning', 'Afternoon', 'Evening', 'Night'],
  },
  {
    id: 2,
    question: 'Which setting resonates with you most?',
    options: ['Garden in bloom', 'Coastal breeze', 'Forest retreat', 'Urban sophistication'],
  },
  {
    id: 3,
    question: 'How would you describe your style?',
    options: ['Romantic', 'Fresh & Clean', 'Bold & Daring', 'Classic & Elegant'],
  },
  {
    id: 4,
    question: 'What mood do you want your scent to evoke?',
    options: ['Confident', 'Playful', 'Mysterious', 'Serene'],
  },
];

const recommendations = {
  floral: {
    name: 'Velvet Dreams',
    category: 'Floral',
    description: 'Perfect for the romantic soul who loves timeless elegance',
    image: 'https://images.pexels.com/photos/7796378/pexels-photo-7796378.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  fresh: {
    name: 'Ocean Breeze',
    category: 'Fresh',
    description: 'Ideal for those who embrace life with energy and joy',
    image: 'https://images.pexels.com/photos/7796366/pexels-photo-7796366.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  woody: {
    name: 'Sandalwood Silk',
    category: 'Woody',
    description: 'For the bold individual who stands out in any crowd',
    image: 'https://images.pexels.com/photos/7795998/pexels-photo-7795998.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  oriental: {
    name: 'Amber Luxe',
    category: 'Oriental',
    description: 'Designed for classic sophistication and refined taste',
    image: 'https://images.pexels.com/photos/7796373/pexels-photo-7796373.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
};

export default function ScentQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [recommendation, setRecommendation] = useState<keyof typeof recommendations>('floral');

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = optionIndex;
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 300);
    } else {
      const avgAnswer = newAnswers.reduce((a, b) => a + b, 0) / newAnswers.length;
      if (avgAnswer <= 0.5) setRecommendation('floral');
      else if (avgAnswer <= 1.5) setRecommendation('fresh');
      else if (avgAnswer <= 2.5) setRecommendation('woody');
      else setRecommendation('oriental');

      setTimeout(() => {
        setShowResult(true);
      }, 300);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResult(false);
  };

  if (showResult) {
    const result = recommendations[recommendation];
    return (
      <section id="quiz" className="py-24 bg-gradient-to-b from-ivory to-mauve/20 dark:from-charcoal dark:to-mauve/20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 animate-bounce">
              <Sparkles className="w-16 h-16 text-gold mx-auto" />
            </div>

            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-reveal">
              <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
                Your Perfect Scent
              </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8 items-center bg-ivory/80 dark:bg-charcoal/80 backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl p-8">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src={result.image}
                  alt={result.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-left space-y-4">
                <div className="inline-block px-4 py-2 bg-gold/20 rounded-full text-sm font-semibold text-gold mb-2">
                  {result.category}
                </div>
                <h3 className="text-3xl font-serif font-bold text-charcoal dark:text-ivory">
                  {result.name}
                </h3>
                <p className="text-lg text-charcoal/70 dark:text-ivory/70">
                  {result.description}
                </p>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-gold to-mauve text-ivory font-medium rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105">
                    Shop Now
                  </button>
                  <button
                    onClick={resetQuiz}
                    className="px-6 py-3 border-2 border-gold text-charcoal dark:text-ivory rounded-full hover:bg-gold hover:text-ivory dark:hover:text-charcoal transition-all duration-300"
                  >
                    Retake Quiz
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <section id="quiz" className="py-24 bg-gradient-to-b from-ivory to-mauve/20 dark:from-charcoal dark:to-mauve/20">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-reveal">
              <span className="bg-gradient-to-r from-gold via-mauve to-blush bg-clip-text text-transparent">
                Discover Your Signature Scent
              </span>
            </h2>
            <p className="text-lg text-charcoal/70 dark:text-ivory/70">
              Answer a few questions and we'll find your perfect fragrance
            </p>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-charcoal/60 dark:text-ivory/60">
                Question {currentStep + 1} of {questions.length}
              </span>
              <span className="text-sm font-semibold text-gold">{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-charcoal/10 dark:bg-ivory/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-gold to-mauve transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="bg-ivory/80 dark:bg-charcoal/80 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-8 text-charcoal dark:text-ivory text-center">
              {currentQuestion.question}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 hover:scale-105 hover:shadow-xl ${
                    answers[currentStep] === index
                      ? 'border-gold bg-gold/10'
                      : 'border-charcoal/20 dark:border-ivory/20 hover:border-gold'
                  }`}
                >
                  <span className="text-lg font-medium text-charcoal dark:text-ivory">
                    {option}
                  </span>
                </button>
              ))}
            </div>

            {currentStep > 0 && (
              <button
                onClick={goBack}
                className="flex items-center gap-2 mx-auto mt-8 px-6 py-3 text-charcoal/70 dark:text-ivory/70 hover:text-gold transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Previous Question
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
