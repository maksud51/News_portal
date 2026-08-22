import { Link } from "react-router-dom";
import { FiTwitter, FiFacebook, FiInstagram } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-brand font-display text-lg font-bold text-white">
              L
            </span>
            <span className="font-display text-lg font-bold">The Daily Ledger</span>
          </div>
          <p className="mt-3 text-sm text-ink/60">
            Independent reporting, written by the community. Read, write, publish.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Sections</h4>
          <ul className="space-y-2 text-sm text-ink/70">
            <li><Link to="/news" className="hover:text-brand">Latest news</Link></li>
            <li><Link to="/create" className="hover:text-brand">Write a story</Link></li>
            <li><Link to="/dashboard" className="hover:text-brand">Your dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Company</h4>
          <ul className="space-y-2 text-sm text-ink/70">
            <li><Link to="/contact" className="hover:text-brand">Contact us</Link></li>
            <li><a href="#" className="hover:text-brand">About</a></li>
            <li><a href="#" className="hover:text-brand">Privacy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Follow</h4>
          <div className="flex gap-3 text-xl text-ink/60">
            <a href="#" aria-label="Twitter" className="hover:text-brand"><FiTwitter /></a>
            <a href="#" aria-label="Facebook" className="hover:text-brand"><FiFacebook /></a>
            <a href="#" aria-label="Instagram" className="hover:text-brand"><FiInstagram /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-line py-5">
        <p className="container-page text-center text-xs text-ink/50">
          © {new Date().getFullYear()} The Daily Ledger. Built with the MERN stack.
        </p>
      </div>
    </footer>
  );
}
