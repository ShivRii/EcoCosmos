
import { useState, useEffect, useRef } from 'react'
import {
  Send,
  LoaderCircle,
  Maximize2,
} from 'lucide-react'
import EcoIcon from '../icons/EcoIcon'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'
import { sendAIMessage } from '../../services/api/aiChat'

function AIChat({
  studentProfile,
  compact = false,
  onExpand,
  scienceContext = '',
}) {
  const [messages, setMessages] = useState([])
  const [question, setQuestion] = useState(scienceContext || '')
  const questionInputRef = useRef(null)

  useEffect(() => {
    if (!scienceContext) return

    questionInputRef.current?.focus({ preventScroll: true })
    questionInputRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }, [scienceContext])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const classLevel = String(studentProfile?.classLevel || '9')

  const suggestions = [
    'Why is Earth getting warmer?',
    'How do asteroids move?',
    'What causes solar flares?',
    'How does air pollution affect our health?',
  ]

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedQuestion = question.trim()

    if (!trimmedQuestion || loading) return

    const previousMessages = messages.map(({ role, content }) => ({
      role,
      content,
    }))

    setMessages((previous) => [
      ...previous,
      { role: 'user', content: trimmedQuestion },
    ])

    setQuestion('')
    setError('')
    setLoading(true)

    try {
      const result = await sendAIMessage({
        classLevel,
        question: trimmedQuestion,
        conversationHistory: previousMessages.slice(-8),
        scienceContext,
      })

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', content: result.answer },
      ])
    } catch (err) {
      setError(err.message || 'Unable to connect to the AI service.')
    } finally {
      setLoading(false)
    }
  }

  function renderMessages() {
    return messages.map((message, index) => (
      <div
        key={`${index}-${message.role}`}
        className={`flex ${
          message.role === 'user' ? 'justify-end' : 'justify-start'
        }`}
      >
        <div
          className={`min-w-0 max-w-[95%] rounded-2xl px-4 py-4 sm:max-w-[92%] sm:px-5 ${
            message.role === 'user'
              ? 'border border-cyan-200/10 bg-[#203642]/90 text-white'
              : 'cosmos-glass text-[#D1D5DB]'
          }`}
        >
          {message.role === 'user' ? (
            <p className="whitespace-pre-wrap text-sm leading-7">
              {message.content}
            </p>
          ) : (
            <div className="ai-response text-sm leading-7">
              <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="mb-4 mt-6 text-xl font-semibold text-white">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="mb-3 mt-6 text-lg font-semibold text-white">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="mb-2 mt-5 text-base font-semibold text-white">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p className="mb-4 leading-7 text-[#D1D5DB]">
                      {children}
                    </p>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-semibold text-white">
                      {children}
                    </strong>
                  ),
                  ul: ({ children }) => (
                    <ul className="mb-4 ml-5 list-disc space-y-2 marker:text-[#A9D9E8]">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="mb-4 ml-5 list-decimal space-y-2 marker:text-[#A9D9E8]">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => (
                    <li className="pl-1 leading-7">{children}</li>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="my-4 border-l-2 border-[#A9D9E8] pl-4 text-[#AEB8C2]">
                      {children}
                    </blockquote>
                  ),
                  table: ({ children }) => (
                    <div className="my-5 overflow-x-auto rounded-xl border border-white/[0.09]">
                      <table className="w-full border-collapse text-left text-sm">
                        {children}
                      </table>
                    </div>
                  ),
                  th: ({ children }) => (
                    <th className="border-b border-white/[0.1] bg-white/[0.04] px-3 py-3 font-semibold text-white">
                      {children}
                    </th>
                  ),
                  td: ({ children }) => (
                    <td className="border-b border-white/[0.06] px-3 py-3 text-[#C5CCD5]">
                      {children}
                    </td>
                  ),
                  hr: () => <hr className="my-5 border-white/[0.1]" />,
                  code: ({ children }) => (
                    <code className="rounded bg-black/30 px-1.5 py-1 font-mono text-[#A9D9E8]">
                      {children}
                    </code>
                  ),
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    ))
  }

  function renderInput() {
    return (
      <form onSubmit={handleSubmit} className="w-full">
        <div className="flex items-end gap-2 rounded-xl border border-white/[0.12] bg-[#0B1420]/90 p-2 shadow-inner">
          <textarea
            ref={questionInputRef}
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault()
                event.currentTarget.form?.requestSubmit()
              }
            }}
            rows={1}
            maxLength={2000}
            placeholder="Ask anything about Earth, climate or space..."
            aria-label="Your science question"
            className="max-h-28 min-h-11 flex-1 resize-y bg-transparent px-3 py-2.5 text-sm leading-6 text-white outline-none placeholder:text-[#748496]"
          />

          <button
            type="submit"
            disabled={!question.trim() || loading}
            aria-label="Send message"
            className="rounded-lg bg-[#A9D9E8] p-3 text-[#101216] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Send size={18} />
            )}
          </button>
        </div>

        <p className="mt-2 text-center text-[10px] text-[#748496]">
          AI-generated explanations may contain errors. Verify important scientific facts.
        </p>
      </form>
    )
  }

  // Dashboard compact mode
  if (compact) {
    return (
      <section className="cosmos-glass flex h-[520px] min-h-0 flex-col overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] p-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.08] p-2">
              <EcoIcon name="ai" size={29} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">EcoCosmos AI</h2>
              <p className="mt-1 text-xs text-[#929EAE]">
                Science Explainer · Class {classLevel}
              </p>
            </div>
          </div>

          {onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label="Open full AI Science Explainer"
              className="rounded-lg p-2 text-[#929EAE] transition hover:bg-white/[0.06] hover:text-white"
            >
              <Maximize2 size={17} />
            </button>
          )}
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
          {messages.length === 0 ? (
            <div className="flex min-h-full flex-col justify-center">
              <div className="mx-auto max-w-sm text-center">
                <div className="flex justify-center">
                  <EcoIcon name="ai" size={54} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  Curious about science?
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#929EAE]">
                  Explore Earth, climate, astronomy and space with explanations adapted to your class.
                </p>
              </div>

              <div className="mt-7 space-y-2">
                {suggestions.slice(0, 3).map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setQuestion(suggestion)}
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-left text-sm text-[#C5CCD5] transition hover:border-[#A9D9E8]/30 hover:bg-white/[0.05]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : renderMessages()}

          {loading && (
            <div className="flex items-center gap-3 text-sm text-[#A9D9E8]">
              <LoaderCircle size={17} className="animate-spin" />
              Thinking about your question...
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-400/10 bg-red-400/[0.08] p-3 text-sm text-red-300"
            >
              {error}
            </p>
          )}
        </div>

        <div className="border-t border-white/[0.08] p-3 sm:p-4">
          {renderInput()}
        </div>
      </section>
    )
  }

  const recentQuestions = messages
    .filter((message) => message.role === 'user')
    .slice(-4)
    .reverse()

  return (
    <section className="mx-auto w-full max-w-[1500px] space-y-6">

      {/* Explainer heading */}
      <div className="cosmos-glass relative overflow-hidden rounded-2xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-[80px]" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <EcoIcon name="ai" size={45} />
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#A9D9E8]">
                INTELLIGENT SCIENCE LEARNING
              </p>
            </div>

            <h1 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
              AI Science Explainer
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#AAB8C8]">
              Ask questions, explore scientific ideas and understand the data behind our changing planet and universe.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-cyan-200/15 bg-cyan-200/[0.06] px-4 py-3">
            <EcoIcon name="ai" size={18} />
            <div>
              <p className="text-xs font-semibold text-white">Learning mode</p>
              <p className="mt-0.5 text-[10px] text-[#A9D9E8]">
                Class {classLevel}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main two-column workspace */}
      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.85fr)]">

        {/* Left: Chat workspace */}
        <div className="cosmos-glass flex h-[min(680px,calc(100dvh-180px))] min-h-[480px] min-w-0 flex-col overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-cyan-200/20 bg-cyan-200/[0.08] p-2">
                <EcoIcon name="ai" size={30} />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">Science conversation</h2>
                <p className="mt-1 text-[11px] text-[#929EAE]">
                  Your personal learning workspace
                </p>
              </div>
            </div>

            <span className="rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-[9px] tracking-wider text-emerald-200">
              READY
            </span>
          </div>

          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
            {messages.length === 0 ? (
              <div className="flex min-h-[430px] flex-col justify-center">
                <div className="mx-auto max-w-md text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-200/20 bg-cyan-200/[0.07] shadow-[0_0_35px_rgba(103,232,249,0.10)]">
                    <EcoIcon name="ai" size={58} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    Where shall we explore?
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#929EAE]">
                    Start a conversation about our planet, the climate, astronomy or the science of space.
                  </p>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {suggestions.map((suggestion, index) => {
                    const topicIcons = ['earth', 'space', 'ai', 'overview']

                    return (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setQuestion(suggestion)}
                        className="group flex min-h-[76px] items-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.025] p-4 text-left transition hover:border-cyan-200/25 hover:bg-cyan-200/[0.045]"
                      >
                        <span className="rounded-lg border border-cyan-200/15 bg-cyan-200/[0.06] p-2 text-[#A9D9E8]">
                          <EcoIcon name={topicIcons[index]} size={22} />
                        </span>
                        <span className="text-xs leading-5 text-[#C5CCD5] group-hover:text-white">
                          {suggestion}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              renderMessages()
            )}

            {loading && (
              <div className="flex items-center gap-3 text-sm text-[#A9D9E8]">
                <LoaderCircle size={17} className="animate-spin" />
                Thinking about your question...
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-400/10 bg-red-400/[0.08] p-3 text-sm leading-6 text-red-300"
              >
                {error}
              </p>
            )}
          </div>

          <div className="border-t border-white/[0.08] p-4 sm:p-5">
            {renderInput()}
          </div>
        </div>

        {/* Right: Science context and topic explorer */}
        <aside className="hidden min-w-0 flex-col gap-5 md:flex">

          {/* Learning profile */}
          <div className="cosmos-glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-cyan-200/20 bg-cyan-200/[0.07] p-2">
                <EcoIcon name="overview" size={30} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Learning profile</h3>
                <p className="mt-1 text-[10px] text-[#929EAE]">
                  Personalised explanations
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
              <p className="text-[9px] tracking-[0.18em] text-[#8293A5]">
                YOUR CURRENT CLASS
              </p>
              <p className="mt-2 text-2xl font-semibold text-white">
                Class {classLevel}
              </p>
              <p className="mt-2 text-xs leading-5 text-[#929EAE]">
                Explanations are adapted to your selected learning level.
              </p>
            </div>
          </div>

          {/* Scientific context */}
          <div className="cosmos-glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-blue-200/20 bg-blue-200/[0.07] p-2">
                <EcoIcon name="earth" size={30} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Scientific context</h3>
                <p className="mt-1 text-[10px] text-[#929EAE]">
                  Context supplied to the AI
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
              {scienceContext ? (
                <p className="whitespace-pre-wrap break-words text-xs leading-6 text-[#B7C3D0]">
                  {scienceContext}
                </p>
              ) : (
                <p className="text-xs leading-6 text-[#929EAE]">
                  No specific dataset or page context is selected. Ask a general science question to begin exploring.
                </p>
              )}
            </div>
          </div>

          {/* Topic explorer */}
          <div className="cosmos-glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-violet-200/20 bg-violet-200/[0.07] p-2">
                <EcoIcon name="space" size={30} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Explore topics</h3>
                <p className="mt-1 text-[10px] text-[#929EAE]">
                  Choose a starting point
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                'Climate change',
                'Earth systems',
                'Asteroids',
                'Solar activity',
                'Air quality',
                'Astronomy',
              ].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setQuestion(`Explain ${topic.toLowerCase()} to me.`)}
                  className="rounded-lg border border-white/[0.09] bg-white/[0.025] px-3 py-2 text-[10px] text-[#B8C5D2] transition hover:border-cyan-200/25 hover:bg-cyan-200/[0.05] hover:text-white"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Recent questions */}
          <div className="cosmos-glass hidden rounded-2xl p-5 md:block">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-amber-200/20 bg-amber-200/[0.07] p-2.5">
                <EcoIcon name="lifetime" size={18} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Recent questions</h3>
                <p className="mt-1 text-[10px] text-[#929EAE]">
                  From this conversation
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {recentQuestions.length > 0 ? (
                recentQuestions.map((item, index) => (
                  <button
                    key={`${index}-${item.content}`}
                    type="button"
                    onClick={() => setQuestion(item.content)}
                    className="w-full rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-3 text-left text-xs leading-5 text-[#B8C5D2] transition hover:border-cyan-200/20 hover:text-white"
                  >
                    {item.content}
                  </button>
                ))
              ) : (
                <p className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-4 text-xs leading-5 text-[#8293A5]">
                  Your questions will appear here as you explore.
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default AIChat
