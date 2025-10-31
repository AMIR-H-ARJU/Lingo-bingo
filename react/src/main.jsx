import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import LearnMore from './layouts/Learnmore.jsx'
import Header from './components/header/header.jsx'
import ErrorElement from './components/header/error/errorElement.jsx'
import Home from './components/home/home.jsx'
import Footer from './components/footer/footer.jsx'
import Root from './layouts/root/root.jsx'
import AboutUs from './layouts/about us/aboutus.jsx'
import Tutorials from './layouts/tutorials.jsx'
import Register from './layouts/register/register.jsx'
import Englishh from './layouts/english/Englishh.jsx'
import Russian from './layouts/russian.jsx'
import PrivateRoutes from './layouts/private.jsx'
import AuthProvider from './layouts/auth.jsx'
import SignIn from './signin/signin.jsx'
import Profile from './profile/profile.jsx'
import { ToastContainer } from 'react-toastify'
import Private from './secured/secure.jsx'
import './index.css'
import { HelmetProvider } from 'react-helmet-async'
const router = createBrowserRouter([
  {
    path: '/',
    element: <Root></Root>,
    errorElement: <ErrorElement></ErrorElement>,
    children: [
      {
        path: '/home',
        element: <Home></Home>
      },
      {
        path: '/learnmore',
        element: (<Private><LearnMore></LearnMore></Private>),
        children: [
          {
            path: '/learnmore/english',
            element: <Englishh></Englishh>
          },
          {
            path: '/learnmore/russian',
            element: <Russian></Russian>
          },
          {
            path: '/learnmore/indonesian',
            element: <Englishh></Englishh>
          },
          {
            path: '/learnmore/japanese',
            element: <Englishh></Englishh>
          },
          {
            path: '/learnmore/turkish',
            element: <Englishh></Englishh>
          },
          {
            path: '/learnmore/saudiarabian',
            element: <Englishh></Englishh>
          },
          {
            path: '/learnmore/norwegian',
            element: <Englishh></Englishh>
          },
          {
            path: '/learnmore/korean',
            element: <Englishh></Englishh>
          },
          {
            path: '/learnmore/spanish',
            element: <Englishh></Englishh>
          },
          {
            path: '/learnmore/bengali',
            element: <Englishh></Englishh>
          }
        ]
      },
      {
        path: '/aboutus',
        element: <AboutUs></AboutUs>
      },
      {
        path: '/tutorials',
        element: (<Private><Tutorials></Tutorials></Private>),
      },
      {
        path: '/auth/register',
        element: <Register></Register>
      },
      {
        path: '/auth/signin',
        element: <SignIn></SignIn>
      },
      {
        path: '/auth/profile',
        element: <Profile></Profile>
      }

    ]
  },


]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <AuthProvider>
        <RouterProvider router={router}>
        </RouterProvider>
        <ToastContainer position='bottom-right'>
        </ToastContainer>
      </AuthProvider>
    </HelmetProvider>
  </StrictMode >,
)
