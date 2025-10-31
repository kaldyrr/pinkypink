export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="container py-8 text-sm text-gray-300 flex items-center justify-between">
        <p>© {new Date().getFullYear()} Ultra Pink Visual</p>
        <p className="opacity-80">Built with React, Vite, Tailwind</p>
      </div>
    </footer>
  )
}

