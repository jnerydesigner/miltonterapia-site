import { Leaf } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 border-t border-primary-800 text-primary-200 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Leaf size={24} className="text-accent-500" />
            <span className="text-xl font-bold tracking-tighter text-white">
              Milton<span className="text-accent-500">Terapia</span>
            </span>
          </div>

          <div className="text-sm space-y-1">
            <p className="text-primary-300">Milton Silva Massoterapia</p>
            <p className="text-primary-400">CNPJ: 00.000.000/0001-00</p>
          </div>

          <div className="text-sm text-primary-400">
            <p>&copy; {currentYear} Se Liga Dev</p>
            <p>Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
