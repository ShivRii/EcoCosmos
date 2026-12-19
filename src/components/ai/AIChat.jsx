
import { useState } from 'react'
import {
  Send,
  Sparkles,
  LoaderCircle,
  Maximize2,
} from 'lucide-react'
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
  const [question, setQuestion] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const classLevel = String(studentProfile?.classLevel || '9')

  const suggestions = [
    'Why is Earth getting warmer?',
    'How do asteroids move?',
    'What causes solar flares?',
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

  return (
    <section
      className={`flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101216] ${
        compact ? 'h-[520px]' : 'h-[680px]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.08] p-2">
            <Sparkles size={19} className="text-[#A9D9E8]" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-white">
              EcoCosmos AI
            </h2>
            <p className="mt-1 text-xs text-[#858D97]">
              Science Explainer · Class {classLevel}
            </p>
          </div>
        </div>

        {compact && onExpand && (
          <button
            type="button"
            onClick={onExpand}
            aria-label="Open full AI Science Explainer"
            className="rounded-lg p-2 text-[#858D97] transition hover:bg-white/[0.06] hover:text-white"
          >
            <Maximize2 size={17} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5">
        {messages.length === 0 ? (
          <div className="flex min-h-full flex-col justify-center">
            <div className="mx-auto max-w-sm text-center">
              <Sparkles
                size={32}
                className="mx-auto text-[#A9D9E8]"
              />

              <h3 className="mt-4 text-lg font-semibold text-white">
                Curious about science?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#858D97]">
                Explore Earth, climate, astronomy and space.
                Get explanations adapted to your class.
              </p>
            </div>

            <div className="mt-7 space-y-2">
              {suggestions.map((suggestion) => (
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
        ) : (
          messages.map((message, index) => (
            <div
              key={`${index}-${message.role}`}
              className={`flex ${
                message.role === 'user'
                  ? 'justify-end'
                  : 'justify-start'
              }`}
            >
              <div
                className={`min-w-0 max-w-[95%] rounded-2xl px-4 py-4 sm:max-w-[92%] sm:px-5 ${
                  message.role === 'user'
                    ? 'bg-[#26343B] text-white'
                    : 'border border-white/[0.07] bg-[#191D23] text-[#D1D5DB]'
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
                          <li className="pl-1 leading-7">
                            {children}
                          </li>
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
                        hr: () => (
                          <hr className="my-5 border-white/[0.1]" />
                        ),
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

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-white/[0.08] p-3 sm:p-4"
      >
        <div className="flex items-end gap-2 rounded-xl border border-white/[0.09] bg-[#191D23] p-2">
          <textarea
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
            placeholder="Ask a science question..."
            aria-label="Your science question"
            className="max-h-28 min-h-11 flex-1 resize-y bg-transparent px-3 py-2.5 text-sm leading-6 text-white outline-none placeholder:text-[#747D88]"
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

        <p className="mt-2 text-center text-[10px] text-[#747D88]">
          AI-generated explanations may contain errors. Verify important scientific facts.
        </p>
      </form>
    </section>
  )
}

export default AIChat
