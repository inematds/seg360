export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-16">
      <h1 className="mb-4 text-4xl font-bold text-primary-600">Seg360</h1>
      <p className="mb-8 max-w-lg text-center text-lg text-gray-600">
        Marketplace de seguros contra calamidades naturais. Simule o risco da
        sua regiao, compare planos e contrate online.
      </p>
      <div className="rounded-lg bg-primary-50 px-6 py-4 text-primary-800">
        Em breve — Simulador de Risco por CEP
      </div>
    </div>
  );
}
