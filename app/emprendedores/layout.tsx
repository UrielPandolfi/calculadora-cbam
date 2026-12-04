import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Tu propia franquicia inmobiliaria Coldwell Banker',
  description: 'Suma a tu experiencia el prestigio y las conexiones de Coldwell Banker. Explora tu franquicia con formación, Coaching Directivo permanente y un ecosistema PropTech.',
  icons: {
    icon: '/favicon-cb.svg',
    shortcut: '/favicon-cb.svg',
  },
};

export default function EmprendedoresLayout({children}:{children:React.ReactNode}){
  return children;
}
