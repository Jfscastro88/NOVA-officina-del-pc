import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import BackToTopButton from '../components/workshop/BackToTopButton'
import { quizCopy, quizQuestions } from '../data/componentQuiz'
import { useLanguage, usePageMeta } from '../i18n/useLanguage'

const letters = ['A', 'B', 'C', 'D']

function buildQuestions(copy) {
  return quizQuestions.map((question) => ({
    ...question,
    ...copy.questions[question.id],
  }))
}

export default function ComponentQuiz() {
  const { lang } = useLanguage()
  const copy = quizCopy[lang] ?? quizCopy.it
  usePageMeta(copy.metaTitle, copy.metaDescription)

  const questions = useMemo(() => buildQuestions(copy), [copy])
  const [started, setStarted] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [current, setCurrent] = useState(0)
  const [picked, setPicked] = useState(null)
  const [answers, setAnswers] = useState({})

  const question = questions[current]
  const answeredCount = Object.keys(answers).length
  const score = questions.filter((item) => answers[item.id] === item.correct).length

  const reset = () => {
    setStarted(false)
    setShowResult(false)
    setCurrent(0)
    setPicked(null)
    setAnswers({})
  }

  const choose = (index) => {
    if (picked !== null) return
    setPicked(index)
    setAnswers((prev) => ({ ...prev, [question.id]: index }))
  }

  const goNext = () => {
    if (current >= questions.length - 1) {
      setShowResult(true)
      return
    }
    setCurrent((value) => value + 1)
    setPicked(null)
  }

  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-gradient-to-b from-dark-purple via-primary to-[#120428] px-5 py-12 noise-bg lg:px-8 lg:py-16">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/25 blur-[90px]" />
        <div className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-yellow/10 blur-[80px]" />

        <div className="relative mx-auto max-w-3xl">
          {!started ? (
            <Intro copy={copy} questions={questions} onStart={() => setStarted(true)} />
          ) : showResult ? (
            <Result copy={copy} questions={questions} answers={answers} score={score} onRetry={reset} />
          ) : (
            <QuestionCard
              copy={copy}
              question={question}
              index={current}
              total={questions.length}
              picked={picked}
              progress={answeredCount}
              onChoose={choose}
              onNext={goNext}
            />
          )}
        </div>
      </main>
      <BackToTopButton />
    </>
  )
}

function Intro({ copy, questions, onStart }) {
  const days = [1, 2]

  return (
    <section className="card-depth rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-sm sm:p-10">
      <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-yellow">{copy.kicker}</span>
      <h1 className="mt-3 font-display text-4xl text-white md:text-5xl">{copy.title}</h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{copy.intro}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {days.map((day) => (
          <div key={day} className="rounded-2xl border border-white/10 bg-dark-purple/40 p-4">
            <h2 className="text-sm font-extrabold text-yellow">{copy.dayTitle(day)}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {questions
                .filter((item) => item.day === day)
                .map((item) => (
                  <li
                    key={item.id}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white"
                  >
                    {item.component}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onStart}
        className="btn-gaming mt-8 rounded-full bg-yellow px-7 py-3 text-sm font-extrabold text-dark-purple transition-transform hover:-translate-y-0.5"
      >
        {copy.start}
      </button>
    </section>
  )
}

function QuestionCard({ copy, question, index, total, picked, progress, onChoose, onNext }) {
  const answered = picked !== null
  const isCorrect = picked === question.correct
  const isLast = index === total - 1

  return (
    <section aria-labelledby="quiz-question">
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent to-yellow"
          animate={{ width: `${(progress / total) * 100}%` }}
          transition={{ duration: 0.35 }}
        />
      </div>

      <div className="mb-4 flex items-center justify-between gap-3 text-sm">
        <span className="font-bold text-white/70">{copy.questionOf(index + 1, total)}</span>
        <span className="rounded-full bg-yellow px-3 py-1 text-xs font-extrabold text-dark-purple">
          {copy.dayLabel(question.day)}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          className="card-depth overflow-hidden rounded-3xl border border-white/10 bg-white/10 backdrop-blur-sm"
        >
          <div className="grid sm:grid-cols-[9rem_1fr]">
            <img
              src={question.image}
              alt={question.component}
              className="h-40 w-full object-cover sm:h-full"
            />
            <div className="p-5 sm:p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-yellow">{question.component}</p>
              <h1 id="quiz-question" className="mt-2 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                {question.question}
              </h1>
            </div>
          </div>

          <div className="flex flex-col gap-2 px-4 pb-5 sm:px-6" role="group" aria-label={question.question}>
            {question.answers.map((answer, answerIndex) => {
              const isPicked = picked === answerIndex
              const isRight = answerIndex === question.correct
              let tone = 'border-white/15 bg-white/5 text-white hover:border-yellow hover:bg-yellow/10'
              if (answered && isRight) tone = 'border-green-400/70 bg-green-500/20 text-green-200'
              else if (answered && isPicked) tone = 'border-red-400/70 bg-red-500/20 text-red-200'
              else if (answered) tone = 'border-white/10 bg-white/5 text-white/40'

              return (
                <button
                  key={answer}
                  type="button"
                  disabled={answered}
                  onClick={() => onChoose(answerIndex)}
                  className={`flex items-center gap-3 rounded-2xl border px-3 py-3 text-start text-sm font-bold transition-colors sm:text-base ${tone}`}
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-dark-purple text-xs font-extrabold text-yellow">
                    {letters[answerIndex]}
                  </span>
                  <span>{answer}</span>
                </button>
              )
            })}
          </div>

          {answered && (
            <div className="px-4 pb-5 sm:px-6">
              <div
                className={`flex items-start gap-2 rounded-2xl p-4 text-sm font-semibold ${
                  isCorrect ? 'bg-green-500/15 text-green-200' : 'bg-red-500/15 text-red-200'
                }`}
              >
                {isCorrect ? <CheckCircle2 className="mt-0.5 shrink-0" size={18} /> : <XCircle className="mt-0.5 shrink-0" size={18} />}
                <p>
                  <span className="font-extrabold">{isCorrect ? copy.right : copy.wrong} </span>
                  {!isCorrect && (
                    <span>
                      {copy.correctWas}: {question.answers[question.correct]}.{' '}
                    </span>
                  )}
                  {question.feedback}
                </p>
              </div>

              <button
                type="button"
                onClick={onNext}
                className="btn-gaming mt-4 rounded-full bg-yellow px-6 py-3 text-sm font-extrabold text-dark-purple transition-transform hover:-translate-y-0.5"
              >
                {isLast ? copy.seeResult : copy.next}
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}

function Result({ copy, questions, answers, score, onRetry }) {
  const message = score === questions.length ? copy.perfect : score >= 11 ? copy.good : copy.keep

  return (
    <section className="card-depth rounded-3xl border border-yellow/30 bg-white/10 p-6 text-center backdrop-blur-sm sm:p-10">
      <Trophy className="mx-auto text-yellow" size={42} />
      <h1 className="mt-4 font-display text-3xl text-white sm:text-4xl">{message}</h1>
      <p className="mt-2 text-lg font-bold text-yellow">{copy.score(score, questions.length)}</p>

      <h2 className="mt-8 text-start text-sm font-extrabold uppercase tracking-wider text-white/60">{copy.review}</h2>
      <ul className="mt-3 grid gap-2 text-start sm:grid-cols-2">
        {questions.map((item) => {
          const ok = answers[item.id] === item.correct
          return (
            <li
              key={item.id}
              className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold ${
                ok ? 'bg-green-500/15 text-green-200' : 'bg-red-500/15 text-red-200'
              }`}
            >
              {ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              <span>
                {copy.dayLabel(item.day)} · {item.component}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="btn-gaming inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3 text-sm font-extrabold text-dark-purple transition-transform hover:-translate-y-0.5"
        >
          <RotateCcw size={16} />
          {copy.retry}
        </button>
        <Link
          to="/"
          className="rounded-full border border-white/20 px-6 py-3 text-sm font-extrabold text-white transition-colors hover:border-yellow hover:text-yellow"
        >
          {copy.home}
        </Link>
      </div>
    </section>
  )
}
