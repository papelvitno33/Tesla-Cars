import { Link } from 'react-router-dom';

export function Footer() {
  const links = [
    'Tesla © 2026',
    'Privacy & Legal',
    'Vehicle Recalls',
    'Contact',
    'News',
    'Get Updates',
    'Locations',
  ];

  return (
    <footer className="bg-[#050505] py-12 border-t border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-center md:justify-between gap-6">
        <div className="text-xl font-bold tracking-[0.2em] uppercase text-white hidden lg:block">
          Tesla
        </div>
        
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-[10px] font-medium tracking-widest text-gray-500 uppercase">
          {links.map((link) => (
            <li key={link}>
              <Link to="#" className="hover:text-white transition-colors">
                {link}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
