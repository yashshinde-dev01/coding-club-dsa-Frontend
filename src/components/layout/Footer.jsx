export function Footer() {
  return (
    <footer className="py-[18px] px-[42px] max-[800px]:py-[16px] max-[800px]:px-[22px] border-t border-[#e9edf1] text-[#9aa3ad] text-[10px] max-[580px]:text-[9px] text-center">
      <p className="m-0">
        Built for consistency, not shortcuts.
        <span className="px-[5px]">·</span>
        Coding Club
      </p>

      <div className="flex items-center justify-center gap-[20px] mt-[13px]">
        {/* WhatsApp */}
        <a
          href="https://chat.whatsapp.com/KAY8UgVvCmRJMHssQixAaY"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Join Coding Club on WhatsApp"
          title="WhatsApp"
          className="text-[#25D366] hover:scale-110 transition-transform"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[19px] h-[19px]"
            fill="currentColor"
          >
            <path d="M20.52 3.48A11.87 11.87 0 0 0 12.05 0C5.45 0 .08 5.37.08 11.97c0 2.11.55 4.17 1.59 5.98L0 24l6.21-1.63a11.9 11.9 0 0 0 5.84 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.21-3.51-8.41ZM12.06 21.8h-.01a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.69.97.98-3.6-.23-.37a9.83 9.83 0 0 1-1.51-5.25c0-5.43 4.42-9.85 9.85-9.85a9.78 9.78 0 0 1 6.97 2.89 9.78 9.78 0 0 1 2.88 6.97c0 5.43-4.42 9.82-9.86 9.82Zm5.4-7.37c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.89-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.3 1.27.49 1.7.63.71.22 1.36.19 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
          </svg>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/company/coding-club-dypcet"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Coding Club on LinkedIn"
          title="LinkedIn"
          className="text-[#0A66C2] hover:scale-110 transition-transform"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[19px] h-[19px]"
            fill="currentColor"
          >
            <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM8.1 18.5H5.13V9h2.97v9.5ZM6.61 7.7a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM19 18.5h-2.96v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.19-1.77 2.43v4.7H9.78V9h2.84v1.3h.04c.4-.75 1.36-1.53 2.8-1.53 3 0 3.55 1.98 3.55 4.56v5.17Z" />
          </svg>
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/codingclub_dypcet/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Coding Club on Instagram"
          title="Instagram"
          className="text-[#C13584] hover:scale-110 transition-transform"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[19px] h-[19px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
