export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t py-4 hidden md:block"
      style={{ background: 'var(--footer-bg)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>&copy; 2026 NOVAHUB</p>
        <div className="flex items-center gap-4">
          <a href="#" className="text-[11px] transition-colors" style={{ color: 'var(--text-muted)' }}>Privacy</a>
          <a href="#" className="text-[11px] transition-colors" style={{ color: 'var(--text-muted)' }}>Terms</a>
        </div>
      </div>
    </footer>
  );
}
