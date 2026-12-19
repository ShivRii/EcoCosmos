
import { useState } from 'react'
import { Send, Sparkles, LoaderCircle, Maximize2 } from 'lucide-react'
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
      <div className="flex items-center justify-between border-b border-white/[0.08] p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.08] p-2">
            <Sparkles size={18} className="text-[#A9D9E8]" />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">
              EcoCosmos AI
            </h2>
            <p className="mt-1 text-[10px] text-[#858D97]">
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
            <Maximize2 size={16} />
          </button>
        )}
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="flex min-h-full flex-col justify-center">
            <div className="mx-auto max-w-xs text-center">
              <Sparkles
                size={28}
                className="mx-auto text-[#A9D9E8]"
              />

              <h3 className="mt-4 text-base font-medium text-white">
                Curious about science?
              </h3>

              <p className="mt-2 text-xs leading-5 text-[#858D97]">
                Ask me about Earth, climate, astronomy or space.
                I'll explain concepts according to your class.
              </p>
            </div>

            <div className="mt-6 space-y-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setQuestion(suggestion)}
                  className="w-full rounded-xl border border-white/[0.08] bg-white/[0.025] px-3 py-3 text-left text-xs text-[#B8C0CA] transition hover:border-[#A9D9E8]/30 hover:bg-white/[0.05]"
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
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-xs leading-6 ${
                  message.role === 'user'
                    ? 'bg-[#26343B] text-white'
                    : 'border border-white/[0.07] bg-[#191D23] text-[#D1D5DB]'
                }`}
              >
                {message.content}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-[#858D97]">
            <LoaderCircle size={15} className="animate-spin" />
            Thinking about your question...
          </div>
        )}

        {error && (
          <p role="alert" className="rounded-lg bg-red-400/[0.08] p-3 text-xs text-red-300">
            {error}
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-white/[0.08] p-3"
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
            className="max-h-24 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-xs text-white outline-none placeholder:text-[#626A74]"
          />

          <button
            type="submit"
            disabled={!question.trim() || loading}
            aria-label="Send message"
            className="rounded-lg bg-[#A9D9E8] p-2.5 text-[#101216] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <Send size={16} />
            )}
          </button>
        </div>

        <p className="mt-2 text-center text-[9px] text-[#626A74]">
          AI-generated explanations may contain errors. Verify important scientific facts.
        </p>
      </form>
    </section>
  )
}

export default AIChat
