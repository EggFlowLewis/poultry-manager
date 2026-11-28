const logo="https://media.base44.com/images/public/6b061182a1600b9474d20b36/bafda81549edc84979539273b58a4939_poultry-manager-logo-transparent.png";
const navLink="flex min-h-[48px] items-center";

export function LegalPage({title,updated,children}){
  return <div className="min-h-screen bg-[#F8FAFC] text-[#0F2537]">
    <header className="border-b border-slate-200 bg-white">
      <nav aria-label="Public navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2">
        <a href="/" aria-label="Home"><img src={logo} alt="Poultry Manager UK" className="h-14 w-28 object-contain"/></a>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
          <a className={navLink} href="/#features">Platform Features</a>
          <a className={navLink} href="/red-tractor-compliance">UK Compliance</a>
          <a className={navLink} href="/#pricing">Pricing</a>
          <a className={navLink} href="/contact">Contact</a>
          <a className={navLink} href="/overview">Client Login</a>
        </div>
      </nav>
    </header>
    <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-slate-600">Last updated {updated}</p>
      <div className="legal mt-8 space-y-4 rounded-lg border border-slate-200 bg-white p-5 leading-relaxed text-slate-700 sm:p-8 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0F2537] [&_h2:first-child]:mt-0 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6 [&_a]:underline">
        {children}
      </div>
    </main>
    <footer className="bg-[#0F2537] py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-5 px-4 text-sm">
        <strong className="w-full">Poultry Manager UK</strong>
        <a href="/red-tractor-compliance">UK Compliance</a>
        <a href="/terms">Terms of Service</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/contact">Contact Us</a>
        <p className="w-full text-xs text-slate-300">© 2026 Poultry Manager UK (A Hicks Group Platform). All rights reserved.</p>
      </div>
    </footer>
  </div>;
}
