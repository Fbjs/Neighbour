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
          text: 'Mantencion y Soporte Técnico',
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
          text: 'Mantencion y Soporte Técnico',
          href: '/services/mantencion-y-soporte-tecnico',
        },
        {
          text: 'Hosting y Datacenter',
          href: '/services/hosting-y-datacenter',
        }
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
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://neighbour.cl/"> Neighbour</a> · All rights reserved.
  `,
};
