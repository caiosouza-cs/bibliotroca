import Link from 'next/link';
import { Button } from './ui/button';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar';

export default function Menu() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-zinc-800 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold text-green-400">TROCALIVROS IFBA</h1>

        <div className="bg-transparent">
          <Menubar className="bg-transparent border-none">
            <MenubarMenu>
              <MenubarTrigger className="text-withe hover:text-green-400">
                Home
              </MenubarTrigger>
              <MenubarContent className="bg-zinc-900 border-l-green-300 text-green-300">
                <MenubarItem>
                  <Link href="/">Como funciona</Link>
                </MenubarItem>

                <MenubarItem>
                  <Link href="/">Algum link</Link>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger className="text-withe hover:text-green-400">
                Login
              </MenubarTrigger>
              <MenubarContent className="bg-zinc-900 border-l-green-300 text-green-300">
                <MenubarItem>
                  <Link href="/login">Login</Link>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                  <Link href="/login">Criar Conta</Link>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>{' '}
            <MenubarMenu>
              <MenubarTrigger className="text-withe hover:text-green-400">
                Sobre
              </MenubarTrigger>
              <MenubarContent className="bg-zinc-900 border-l-green-300 text-green-300">
                <MenubarItem>
                  <Link href="/sobre">TrocaLivros</Link>
                </MenubarItem>
                <MenubarItem>
                  <Link href="/sobre">Desenvolvedores</Link>
                </MenubarItem>

                <MenubarItem>
                  <Link href="/sobre">Novidades...</Link>
                </MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        </div>
      </div>
    </nav>
  );
}
