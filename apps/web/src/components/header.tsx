import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-primary-600">
          Seg360
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/simulador"
            className="text-sm text-gray-600 hover:text-primary-600"
          >
            Simulador de Risco
          </Link>
          <Link
            href="/corretor"
            className="text-sm text-gray-600 hover:text-primary-600"
          >
            Para Corretores
          </Link>
          <Link
            href="/login"
            className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
          >
            Entrar
          </Link>
        </div>
      </nav>
    </header>
  );
}
