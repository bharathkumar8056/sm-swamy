'use client'

export function WhatsAppWidget() {
  const whatsappNumber = '7639712589'
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hello%20S.M.SWAMYS%2C%20I%20would%20like%20to%20get%20more%20information%20about%20your%20products.`

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 hover:scale-110 transition-transform duration-200"
      aria-label="Contact us on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        <circle cx="30" cy="30" r="28" fill="#25D366" />
        <path
          d="M30 12C20.6 12 13 19.6 13 29c0 3.1.8 6.1 2.2 8.8l-2.3 6.8 7.1-2.3c2.5 1.3 5.3 2 8.3 2 9.4 0 17-7.6 17-17S39.4 12 30 12zm0 31.2c-2.8 0-5.5-.7-7.9-2l-.6-.3-5.9 1.9 1.9-5.7-.4-.6c-1.4-2.3-2.2-5-2.2-7.8 0-7.8 6.4-14.2 14.2-14.2S44.2 21 44.2 28.8s-6.4 14.4-14.2 14.4z"
          fill="white"
        />
        <path
          d="M24.5 26c-.4-1-.8-1-.9-1.1-.3-.3-.8-.3-1.2 0s-1.6 1.6-2 2c-.3.3-.6.1-.8 0-.2-.1-1-1-2.4-2.7-1.8-2.1-2.1-3.1-2.1-3.4 0-.3.1-.7.4-1 .3-.3.6-.3.9-.3.2 0 .4 0 .6 0 .2 0 .5.1.7.5.2.4 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.3.3-.5.5-.2.2-.3.2-.5.4-.2.2-.1.4 0 .6.1.2.5 1.1 1.4 2.1 1.2 1.3 2.1 1.6 2.4 1.8.2.1.4.1.6 0 .2-.2.7-.8.9-1.1.2-.3.4-.3.6-.2s1.6.8 1.9 1 .4.2.5.3.1.5 0 1-.3 1.5-.6 1.7z"
          fill="white"
        />
      </svg>
    </a>
  )
}
