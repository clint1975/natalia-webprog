// import React from 'react';
// import './App.css';

// function App() {

//   return (
//     <div className="App">
//       <header className="App-header">
//         <h1>Welcome to My React App!</h1>
//         <p>
//           Name: Cyrell Jane Romero <br />
//           Email: cyrell.romero11@gmail.com <br />
//           Section: INF 234 <br />
//           Course: BSIT - MWA <br />
//         </p>
//       </header>
//     </div>
//   );
// }

// export default App;

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

//HomePageLayout
import Layout from './components/Layout';
import ArticlePage from './pages/ArticlePage';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
    {
      path: '',
      element: <HomePage />,
    },
     {
      path: 'about',
      element: <AboutPage />,
    },
     {
      path: 'articles',
      element: <ArticlePage />,
    },
    ],
  },
];

const router = createBrowserRouter(routes);

function App() {
  return (
    <>
    <RouterProvider router={router} />
    </>
  );
}

export default App;