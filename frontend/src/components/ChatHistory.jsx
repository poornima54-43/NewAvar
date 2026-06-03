import React, { useEffect, useRef } from 'react'

function ChatHistory({ messages }) {
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div
      ref={scrollRef}
      className="chat-history-scroll"
      style={{
        flex: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        padding: '24px',
      }}
    >
      {messages.length === 0 ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100%',
            gap: '16px',
            textAlign: 'center',
          }}
        >
          <div style={{ opacity: 0.3, transform: 'rotate(-2deg)' }}>
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <p style={{ fontFamily: "'Architects Daughter', cursive", fontSize: 18, margin: '6px 0 0 0' }}>
              Your canvas is empty...
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', maxWidth: '480px' }}>
            {['Tell me a story', 'How does AI work?', 'Draw me a poem', 'What can you do?'].map((prompt) => (
              <button
                key={prompt}
                onClick={() => window.dispatchEvent(new CustomEvent('send-prompt', { detail: prompt }))}
                style={{
                  padding: '8px 16px',
                  height: '36px',
                  background: 'white',
                  border: '2px solid #1a1a1a',
                  borderRadius: '15px 225px 15px 255px/225px 15px 255px 15px',
                  fontFamily: "'Indie Flower', cursive",
                  fontSize: 13,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: '3px 3px 0px rgba(0,0,0,0.05)',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => { e.target.style.transform = 'scale(1.05) rotate(1deg)'; e.target.style.background = '#f0f0f0' }}
                onMouseLeave={(e) => { e.target.style.transform = 'scale(1) rotate(0deg)'; e.target.style.background = 'white' }}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        messages.map((message, index) => {
          const isUser = message.role === 'user'
          return (
            <div
              key={index}
              style={{
                display: 'flex',
                justifyContent: isUser ? 'flex-end' : 'flex-start',
                width: '100%',
              }}
            >
              <div
                style={{
                  maxWidth: '78%',
                  padding: '10px 16px',
                  borderRadius: isUser 
                    ? '12px 12px 4px 12px' 
                    : '12px 12px 12px 4px',
                  background: isUser ? '#1a1a1a' : 'white',
                  color: isUser ? '#fffcf5' : '#1a1a1a',
                  border: isUser ? 'none' : '2px solid #1a1a1a',
                  fontFamily: "'Indie Flower', cursive",
                  fontSize: 15,
                  lineHeight: 1.5,
                  boxShadow: '4px 4px 0px rgba(0,0,0,0.05)',
                  transform: `rotate(${isUser ? '0.3deg' : '-0.3deg'})`,
                }}
              >
                {message.content}
              </div>
            </div>
          )
        })
      )}

      <style>{`
        .chat-history-scroll::-webkit-scrollbar {
          width: 10px;
        }
        .chat-history-scroll::-webkit-scrollbar-thumb {
          background: rgba(26, 26, 26, 0.18);
          border-radius: 999px;
        }
      `}</style>
    </div>
  )
}

export default React.memo(ChatHistory)
