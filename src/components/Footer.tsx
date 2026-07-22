export default function Footer() {
  return (
    <footer className="bg-navy-950 px-6 py-16 text-slate-400" style={{ background: "#060a17" }}>
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-blue-400 font-bold">
                C
              </span>
              <span className="text-lg font-semibold tracking-tight">Cloudsfer</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              Cloud-to-cloud data migration and backup across 20+ providers.
              Trusted by IT teams worldwide for 16+ years.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Cloud Services</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Backup</a></li>
              <li><a href="#" className="hover:text-white">Cloud Sync</a></li>
              <li><a href="#" className="hover:text-white">Cloud Transfer</a></li>
              <li><a href="#" className="hover:text-white">Multi-User Migration</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Case Studies</a></li>
              <li><a href="#" className="hover:text-white">Our Blog</a></li>
              <li><a href="#" className="hover:text-white">Partners</a></li>
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>+1 866-892-9090</li>
              <li>100 Park Avenue 16th Floor</li>
              <li>New York, NY 10017-5538</li>
              <li>United States</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Cloudsfer. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
