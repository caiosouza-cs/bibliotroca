import Link from 'next/link';
import { Button } from './ui/button';

export default function Menu() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-zinc-800 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold text-green-400">TROCALIVROS IFBA</h1>

        <ul className="flex">
          <li className="hover:text-green-400 transition">
            <Button
              variant="ghost"
              className="hover:text-green-400 m-1 p-0 w-16"
            >
              <Link className="p-3" href="/">
                Home
              </Link>
            </Button>
          </li>
          <li className="hover:text-green-400 transition">
            <Button
              variant="ghost"
              className="hover:text-green-400 m-1 p-0 w-16"
            >
              <Link className="p-3" href="/login">
                Login
              </Link>
            </Button>
          </li>
          <li className="hover:text-green-400 transition">
            <Button
              variant="ghost"
              className="hover:text-green-400 m-1 p-0 w-16"
            >
              <Link className="p-3" href="/sobre">
                Sobre
              </Link>
            </Button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
