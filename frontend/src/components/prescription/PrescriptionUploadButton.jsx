import React, { useRef } from 'react'

export default function PrescriptionUploadButton({ onUpload, disabled }) {
  const fileInputRef = useRef(null)

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click()
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 10 * 1024 * 1024) {
      alert('File is too large. Maximum size is 10 MB.')
      e.target.value = ''
      return
    }

    alert('Step 1: File selected - ' + file.name + ' (' + file.size + ' bytes)')
    try {
      onUpload(file)
    } catch (err) {
      alert('Error in onUpload call: ' + err.message)
    }
    // Delay clearing the input just in case
    setTimeout(() => { e.target.value = '' }, 500)
  }

  return (
    <div className="upload-btn-wrapper">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg, image/png, image/webp, application/pdf, .jpg, .jpeg, .png, .webp, .pdf"
        style={{ display: 'none' }}
      />
      <button
        className="chat-input-btn upload-btn"
        onClick={handleClick}
        disabled={disabled}
        title="Upload Prescription"
        style={{
          width: 52,
          height: 52,
          padding: 0,
          border: '2px solid #1a1a1a',
          borderRadius: '50%',
          background: 'white',
          color: '#1a1a1a',
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '4px 4px 0px rgba(0,0,0,0.05)',
          opacity: disabled ? 0.5 : 1
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
        </svg>
      </button>
      <style>{`
        .upload-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 6px 6px 0px rgba(0,0,0,0.1) !important;
        }
      `}</style>
    </div>
  )
}
