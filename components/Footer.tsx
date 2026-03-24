import { Coffee, Globe, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black py-12 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Coffee className="w-6 h-6 text-amber-500" />
          <span className="text-xl font-bold bg-linear-to-r from-amber-200 to-amber-600 bg-clip-text text-transparent">
            Outlyn
          </span>
        </div>

        <div className="flex items-center gap-6 text-neutral-400">
          <a href="#" className="hover:text-amber-500 transition-colors"><Globe className="w-5 h-5" /></a>
          <a href="#" className="hover:text-amber-500 transition-colors"><Mail className="w-5 h-5" /></a>
          <a href="#" className="hover:text-amber-500 transition-colors"><Phone className="w-5 h-5" /></a>
        </div>

        <p className="text-neutral-500 text-sm">
          &copy; {new Date().getFullYear()} Outlyn Cafe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
