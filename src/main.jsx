import ReactDOM from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import 'bootstrap-icons/font/fonts/bootstrap-icons.woff';

import NotFound404 from './NotFound404.jsx';

import Blog         from './apps/web-portfolio/components/Blog.jsx';
import ContactForm  from './apps/web-portfolio/components/ContactForm.jsx';
import Projects     from './apps/web-portfolio/components/Projects.jsx';
import WebPortfolio from './apps/web-portfolio/components/WebPortfolio.jsx';

import PixelCircle from './apps/pixel-circle/components/PixelCircle.jsx';

const router = createHashRouter([
  {
    path: '/',
    errorElement: <NotFound404 />,
    children: [
      {
        path: '/',
        children: [
          {
            path: '/',
            element: <WebPortfolio />,
          },
          {
            path: '/projects',
            element: <Projects />,
          },
          {
            path: '/blog',
            element: <Blog />,
          },
          {
            path: '/contactme',
            element: <ContactForm />,
          },
        ],
      },
      {
        path: '/pixel-circle',
        element: <PixelCircle />
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(<RouterProvider router={router} />);

(function(url) {
  if (window.location.hash === '#/apps/pixel-circle') {
    return;
  }

  const img = new Image();

  img.onload = async function() {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const buffer = await response.arrayBuffer();
      const base64String = btoa(
        new Uint8Array(buffer).reduce((data, byte) => data + String.fromCharCode(byte), '')
      );

      console.log(
        '%c ', [
          'padding: 100px 120px',
          `background: url(data:image/gif;base64,${base64String})`,
          'background-size: cover'
        ].join(';')
      );
    } catch (error) {
      console.error("Error converting remote GIF:", error);
    }
  };
  img.crossOrigin='anonymous';
  img.src = url;
})('https://i.giphy.com/LPFNd1AJBoYcVUExmE.webp');
