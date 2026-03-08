import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Info, 
  ChevronRight, 
  RotateCcw, 
  Trophy, 
  BookOpen,
  Filter,
  GraduationCap
} from 'lucide-react';
import { QUESTIONS, Question, Blank } from './types';

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');

  const filteredQuestions = useMemo(() => {
    if (difficultyFilter === 'All') return QUESTIONS;
    return QUESTIONS.filter(q => q.difficulty === difficultyFilter);
  }, [difficultyFilter]);

  const currentQuestion = filteredQuestions[currentIdx];

  const handleSelectOption = (blankId: string, option: string) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [blankId]: option }));
  };

  const handleSubmit = () => {
    if (Object.keys(userAnswers).length < currentQuestion.blanks.length) return;
    
    let correctCount = 0;
    currentQuestion.blanks.forEach(blank => {
      if (userAnswers[blank.id] === blank.correct) {
        correctCount++;
      }
    });

    if (correctCount === currentQuestion.blanks.length) {
      setScore(prev => prev + 1);
    }
    
    setIsSubmitted(true);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentIdx < filteredQuestions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setUserAnswers({});
      setIsSubmitted(false);
      setShowFeedback(false);
    } else {
      // End of quiz logic
      alert(`Quiz Finished! Your score: ${score}/${filteredQuestions.length}`);
      resetQuiz();
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setUserAnswers({});
    setIsSubmitted(false);
    setShowFeedback(false);
    setScore(0);
  };

  const renderSentence = () => {
    const parts = currentQuestion.text.split(/(\{\{\d+\}\})/);
    return parts.map((part, i) => {
      const match = part.match(/\{\{(\d+)\}\}/);
      if (match) {
        const blankIdx = parseInt(match[1]);
        const blank = currentQuestion.blanks[blankIdx];
        const selected = userAnswers[blank.id];
        const isCorrect = isSubmitted && selected === blank.correct;
        const isWrong = isSubmitted && selected !== blank.correct;

        return (
          <span 
            key={i} 
            className={`inline-flex items-center px-3 py-1 mx-1 rounded-md border-b-2 transition-all min-w-[80px] justify-center font-medium
              ${!selected ? 'border-zinc-300 bg-zinc-50 text-zinc-400 italic' : ''}
              ${selected && !isSubmitted ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : ''}
              ${isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : ''}
              ${isWrong ? 'border-rose-500 bg-rose-50 text-rose-700' : ''}
            `}
          >
            {selected || "____"}
          </span>
        );
      }
      return <span key={i} className="text-zinc-800">{part}</span>;
    });
  };

  const getEncouragement = () => {
    const ratio = score / (currentIdx + 1);
    if (ratio >= 0.8) return "Excellent! You're a grammar master! 🌟";
    if (ratio >= 0.5) return "Good job! Keep practicing! 💪";
    return "Don't give up! Every mistake is a learning chance. 📚";
  };

  if (!currentQuestion) return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6">
      <div className="text-center">
        <GraduationCap className="w-16 h-16 text-indigo-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-zinc-800 mb-2">No questions found</h2>
        <button 
          onClick={() => setDifficultyFilter('All')}
          className="text-indigo-600 hover:underline font-medium"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-xl tracking-tight text-zinc-900">GrammarFlow</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-zinc-100 px-3 py-1.5 rounded-full text-sm font-medium text-zinc-600">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Score: {score}/{filteredQuestions.length}</span>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-zinc-400" />
              <select 
                value={difficultyFilter}
                onChange={(e) => {
                  setDifficultyFilter(e.target.value);
                  setCurrentIdx(0);
                  setUserAnswers({});
                  setIsSubmitted(false);
                  setShowFeedback(false);
                }}
                className="bg-transparent text-sm font-medium text-zinc-600 focus:outline-none cursor-pointer"
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Question {currentIdx + 1} of {filteredQuestions.length}</span>
            <span className="text-xs font-bold text-indigo-600">{Math.round(((currentIdx + 1) / filteredQuestions.length) * 100)}% Complete</span>
          </div>
          <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-600"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIdx + 1) / filteredQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <motion.div 
          key={currentQuestion.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100 p-8 md:p-12 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest
              ${currentQuestion.difficulty === 'Beginner' ? 'bg-emerald-100 text-emerald-700' : ''}
              ${currentQuestion.difficulty === 'Intermediate' ? 'bg-amber-100 text-amber-700' : ''}
              ${currentQuestion.difficulty === 'Advanced' ? 'bg-rose-100 text-rose-700' : ''}
            `}>
              {currentQuestion.difficulty}
            </span>
            <span className="text-zinc-300">•</span>
            <span className="text-xs font-medium text-zinc-500">{currentQuestion.category}</span>
          </div>

          <div className="text-2xl md:text-3xl font-medium leading-relaxed mb-12 text-zinc-800">
            {renderSentence()}
          </div>

          {/* Options */}
          <div className="space-y-8">
            {currentQuestion.blanks.map((blank, bIdx) => (
              <div key={blank.id} className="space-y-4">
                <p className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">Select the correct structure:</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {blank.options.map((option) => {
                    const isSelected = userAnswers[blank.id] === option;
                    const isCorrect = isSubmitted && option === blank.correct;
                    const isWrong = isSubmitted && isSelected && option !== blank.correct;

                    return (
                      <button
                        key={option}
                        disabled={isSubmitted}
                        onClick={() => handleSelectOption(blank.id, option)}
                        className={`group relative px-6 py-4 rounded-2xl text-lg font-medium transition-all duration-200 border-2
                          ${!isSubmitted ? 'hover:scale-[1.02] active:scale-[0.98]' : ''}
                          ${!isSelected && !isSubmitted ? 'bg-white border-zinc-100 text-zinc-600 hover:border-indigo-200 hover:bg-indigo-50/30' : ''}
                          ${isSelected && !isSubmitted ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' : ''}
                          ${isCorrect ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-100' : ''}
                          ${isWrong ? 'bg-rose-500 border-rose-500 text-white shadow-lg shadow-rose-100' : ''}
                          ${isSubmitted && !isSelected && option !== blank.correct ? 'bg-zinc-50 border-zinc-100 text-zinc-300 opacity-50' : ''}
                          ${isSubmitted && !isSelected && option === blank.correct ? 'bg-white border-emerald-500 text-emerald-600 border-dashed' : ''}
                        `}
                      >
                        {option}
                        {isCorrect && <CheckCircle2 className="absolute top-2 right-2 w-4 h-4 text-white/80" />}
                        {isWrong && <XCircle className="absolute top-2 right-2 w-4 h-4 text-white/80" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button 
            onClick={resetQuiz}
            className="flex items-center gap-2 text-zinc-400 hover:text-zinc-600 font-medium transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart</span>
          </button>

          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(userAnswers).length < currentQuestion.blanks.length}
              className="px-10 py-4 bg-zinc-900 text-white rounded-2xl font-bold text-lg shadow-xl shadow-zinc-200 hover:bg-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2"
            >
              <span>{currentIdx === filteredQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Feedback Section */}
        <AnimatePresence>
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-12 space-y-6"
            >
              <div className="bg-indigo-50/50 border border-indigo-100 rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-indigo-600 p-2 rounded-xl">
                    <Info className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900">Grammar Insight</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {currentQuestion.blanks.map((blank) => (
                    <React.Fragment key={blank.id}>
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">The Rule</p>
                        <p className="text-zinc-700 leading-relaxed text-sm">{blank.explanation.rule}</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Example</p>
                        <p className="text-zinc-700 leading-relaxed text-sm italic">"{blank.explanation.example}"</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-rose-400">Common Pitfall</p>
                        <p className="text-zinc-700 leading-relaxed text-sm">{blank.explanation.commonMistake}</p>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm">
                <p className="text-zinc-600 font-medium italic">"{getEncouragement()}"</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-6 py-12 border-t border-zinc-200 mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-zinc-400 text-sm">© 2024 GrammarFlow. Designed for excellence in English.</p>
        <div className="flex gap-6">
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-indigo-600 transition-colors">Grammar Guide</a>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-indigo-600 transition-colors">Support</a>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-indigo-600 transition-colors">Teacher Portal</a>
        </div>
      </footer>
    </div>
  );
}
