import { getPermalink, /*getBlogPermalink, getAsset*/ } from './utils/permalinks';

export const headerData = {
  links:[
    {
      text: 'Inicio',
      href: '/',
    },
    {
      text: 'Nosotros',
      href: getPermalink('/about'),
    },
    {
      text: 'Servicios',
      links: [
        {
          text: 'Landing Page',
          href: '/services/landing-page',
        },
        {
          text: 'Smart360',
          href: 'https://smart360.neighbour.cl',
        },
        {
          text: 'Soluciones Digitales',
          href: '/services/soluciones-digitales',
        },
        {
          text: 'Otras Especialidades',
          href: '/#Features2',
        },
        {
          text: 'Mantención y Soporte Técnico',
          href: '/services/mantencion-y-soporte-tecnico',
        },
        {
          text: 'Hosting y Datacenter',
          href: '/services/hosting-y-datacenter',
        }        
      ]
    },
    {
      text: 'Productos',
      links: [
        {
          text: 'Neighbour Market',
          href: 'https://market.neighbour.cl/',
        },
        {
          text: 'Sofía · Asistente IA',
          href: 'https://sofia.neighbour.cl/',
        },
        {
          text: 'Canales Digitales',
          href: '/product/canales-digitales',
        },
        {
          text: 'CRM Fenix',
          href: '/product/fenix',
        },
        {
          text: 'ERP Hydra',
          href: '/product/erp',
        }
      ]
    },
    {
      text: 'Contacto',
      href: getPermalink('/contact'),
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Servicios',
      links: [
        {
          text: 'Landing Page',
          href: '/services/landing-page',
        },
        {
          text: ' Agencia de Marketing',
          href: 'https://smart360.cl',
        },
        {
          text: 'Soluciones Digitales',
          href: '/services/soluciones-digitales',
        },
        {
          text: 'Mantención y Soporte Técnico',
          href: '/services/mantencion-y-soporte-tecnico',
        },
        {
          text: 'Hosting y Datacenter',
          href: '/services/hosting-y-datacenter',
        },
        {
          text: 'Marketing Digital',
          href: '/services/marketing-digital',
        },
        {
          text: 'Telemarketing y Cobranzas',
          href: '/services/telemarketing-cobranzas',
        },
      ]
    },
    {
      title: 'Productos',
      links: [
        {
          text: 'Neighbour Market',
          href: 'https://market.neighbour.cl/',
        },
        {
          text: 'Sofía',
          href: 'https://sofia.neighbour.cl/',
        },
        {
          text: 'Canales Digitales',
          href: '/product/canales-digitales',
        },
        {
          text: 'CRM Fenix',
          href: '/product/fenix',
        },
        {
          text: 'ERP Hydra',
          href: '/product/erp',
        },
        {
          text: 'Campañas de Mailing',
          href: '/product/mailing',
        },
        {
          text: 'Campañas de SMS',
          href: '/product/sms-marketing',
        },
        {
          text: 'Telefonía IP',
          href: '/product/voip',
        },
      ]
    },
    
  ],
  secondaryLinks: [
    { text: 'Términos y Condiciones', href: getPermalink('/terminos') },
    { text: 'Política de Privacidad', href: getPermalink('/privacidad') },
  ],
  socialLinks: [
    { ariaLabel: 'Linkedin', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/company/neighbour-spa/' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/neighbour_spa' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/profile.php?id=100066527478611&mibextid=ZbWKwL' },
    //{ ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
  ],
  footNote: `
    © ${new Date().getFullYear()} <a class="underline" href="https://neighbour.cl/">Neighbour Technology SpA</a> · Todos los derechos reservados.
  `,
};
