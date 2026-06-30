import { useState, useMemo } from 'react';
import { getDailyMathProblems } from '../../data/math';
import type { ArithmeticProblem, WordProblem } from '../../data/math';
import { saveRecord, saveSchedule, getScheduleByItem } from '../../utils/storage';
import { getTodayStr, createSchedule } from '../../utils/spaced-repetition';
import ProgressBar from '../ui/ProgressBar';
import SpeechButton from '../cues/SpeechButton';

type Phase = 'arithmetic1' | 'arithmetic2' | 'word' | 'done';

export default function MathTraining() {
  const [phase, setPhase] = useState<Phase>('arithmetic1');
  const [inputVal, setInputVal] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean; answer: number } | null>(null);
  const [score, setScore] = useState(0);

  const problems = useMemo(() => getDailyMathProblems(), []);

  const currentArith: ArithmeticProblem | null =
    phase === 'arithmetic1' ? problems.arithmetic[0] :
    phase === 'arithmetic2' ? problems.arithmetic[1] : null;

  const currentWord: WordProblem | null =
    phase === 'word' ? problems.word[0] : null;

  const progress = phase === 'arithmetic1' ? 0 : phase === 'arithmetic2' ? 33 : phase === 'word' ? 66 : 100;

  const checkAnswer = async () => {
    const userAns = Number(inputVal.trim());
    if (isNaN(userAns)) return;

    let correctAnswer: number;
    let problemId: string;
    let problemType: string;
    if (currentArith) {
      correctAnswer = currentArith.answer;
      problemId = currentArith.id;
      problemType = 'arithmetic';
    } else if (currentWord) {
      correctAnswer = currentWord.answer;
      problemId = currentWord.id;
      problemType = 'word';
    } else return;

    const correct = userAns === correctAnswer;
    setFeedback({ correct, answer: correctAnswer });
    if (correct) setScore(s => s + 1);
    // Save record + schedule
    const sid = `math:${problemId}`;
    const existing = await getScheduleByItem(sid);
    const schedule = createSchedule(sid, correct, existing, 'math');
    await saveSchedule(schedule);
    await saveRecord({
      date: getTodayStr(),
      mode: 'math',
      correct,
      responseTime: 0,
      cuesUsed: 0,
      problemId,
      problemType,
    });
  };

  const handleNext = () => {
    setFeedback(null);
    setInputVal('');
    if (phase === 'arithmetic1') setPhase('arithmetic2');
    else if (phase === 'arithmetic2') setPhase('word');
    else if (phase === 'word') setPhase('done');
  };

  if (phase === 'done') {
    return (
      <div className="animate-slide-up">
        <div className="card max-w-lg mx-auto text-center py-12">
          <div className="text-7xl mb-6">{score >= 2 ? '🎉' : '💪'}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">今日数学完成！</h2>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-success">{score}</p>
              <p className="text-sm text-gray-500">正确</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-danger">{3 - score}</p>
              <p className="text-sm text-gray-500">错误</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-primary-500">{Math.round(score / 3 * 100)}%</p>
              <p className="text-sm text-gray-500">正确率</p>
            </div>
          </div>
          <p className="text-sm text-gray-400">明天会有新的题目等你来挑战！</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-500">
            {phase === 'arithmetic1' ? '第1题 · 计算' :
             phase === 'arithmetic2' ? '第2题 · 计算' : '第3题 · 应用题'}
          </span>
          <span className="text-xs text-gray-400">3 题</span>
        </div>
        <ProgressBar value={progress} max={100} height="sm" showPercent={false} />
      </div>

      {currentArith && !feedback && (
        <div className="card text-center mb-6">
          <p className="text-sm text-gray-400 mb-4">
            {currentArith.type === 'add' ? '加法' :
             currentArith.type === 'subtract' ? '减法' :
             currentArith.type === 'multiply' ? '乘法' :
             currentArith.type === 'divide' ? '除法' : '混合运算'}
            {currentArith.difficulty === 1 ? ' · 基础' : currentArith.difficulty === 2 ? ' · 进阶' : ' · 挑战'}
          </p>
          <p className="text-4xl font-bold text-gray-800 py-8 font-mono tracking-wider">
            {currentArith.question}
          </p>

          <div className="flex gap-3 max-w-xs mx-auto">
            <input
              type="number"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') checkAnswer(); }}
              placeholder="输入答案..."
              className="input-primary text-center text-2xl font-mono"
              autoFocus
            />
            <button onClick={checkAnswer} className="btn-primary" disabled={!inputVal.trim()}>
              确认
            </button>
          </div>
        </div>
      )}

      {currentWord && !feedback && (
        <div className="card mb-6">
          <p className="text-sm text-gray-400 mb-4">
            应用题 {currentWord.difficulty === 1 ? '· 基础' : currentWord.difficulty === 2 ? '· 进阶' : '· 挑战'}
          </p>
          <div className="bg-amber-50 rounded-xl p-6 mb-6">
            <p className="text-lg text-gray-800 leading-relaxed">{currentWord.question}</p>
          </div>
          {currentWord.hint && (
            <p className="text-sm text-amber-600 mb-4">💡 提示：{currentWord.hint}</p>
          )}
          <div className="flex items-center justify-center mb-4">
            <SpeechButton text={currentWord.question} size="sm" />
          </div>

          <div className="flex gap-3 max-w-xs mx-auto">
            <input
              type="number"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') checkAnswer(); }}
              placeholder="输入答案..."
              className="input-primary text-center text-2xl font-mono"
              autoFocus
            />
            <button onClick={checkAnswer} className="btn-primary" disabled={!inputVal.trim()}>
              确认
            </button>
          </div>
          {currentWord.unit && (
            <p className="text-xs text-gray-400 mt-2">答案单位：{currentWord.unit}</p>
          )}
        </div>
      )}

      {feedback && (
        <div className={`card text-center py-8 animate-bounce-in border-2 ${
          feedback.correct ? 'border-success bg-green-50' : 'border-danger bg-red-50'
        }`}>
          <div className="text-5xl mb-4">{feedback.correct ? '✅' : '❌'}</div>
          <p className="text-xl font-bold mb-2">
            {feedback.correct ? '回答正确！' : '答案不对哦～'}
          </p>
          <p className="text-gray-600 mb-1">
            正确答案是：<span className="text-2xl font-bold text-primary-600">{feedback.answer}</span>
            {currentWord?.unit ? ` ${currentWord.unit}` : ''}
          </p>
          {!feedback.correct && currentWord?.hint && (
            <p className="text-sm text-gray-400 mt-2">解题思路：{currentWord.hint}</p>
          )}
          <button onClick={handleNext} className="btn-primary mt-6">
            {phase === 'word' ? '完成训练 🎉' : '下一题 ▶'}
          </button>
        </div>
      )}
    </div>
  );
}
