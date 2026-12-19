import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Marketplace from './pages/Marketplace'
import LostFound from './pages/LostFound'
import NeedBoard from './pages/NeedBoard'
import Messages from './pages/Messages'
import NotFound from './pages/NotFound'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ResourceDetails from './pages/ResourceDetails'
import CreateListing from './pages/CreateListing'
import ReportLostFound from './pages/ReportLostFound'
import PostNeed from './pages/PostNeed'
import EditListing from './pages/EditListing'
import Register from './pages/Register'
import Requests from './pages/Requests'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/marketplace/:id" element={<ResourceDetails />} />
        <Route path="/lost-found" element={<LostFound />} />
        <Route path="/need-board" element={<NeedBoard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-listing"
          element={
            <ProtectedRoute>
              <CreateListing />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report-lost-found"
          element={
            <ProtectedRoute>
              <ReportLostFound />
            </ProtectedRoute>
          }
        />
        <Route
          path="/post-need"
          element={
            <ProtectedRoute>
              <PostNeed />
            </ProtectedRoute>
          }
        />
        <Route
          path="/messages"
          element={
            <ProtectedRoute>
              <Messages />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-listing/:id"
          element={
            <ProtectedRoute>
              <EditListing />
            </ProtectedRoute>
          }
        />

        <Route
          path="/requests"
          element={
            <ProtectedRoute>
              <Requests />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App