import { Toaster } from "@/components/ui/toaster"
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Privacy from '@/pages/Privacy';
import InboxRailPrivacy from '@/pages/InboxRailPrivacy';
import Home from '@/pages/Home';
import PageNotFound from '@/lib/PageNotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/inbox-rail/privacy" element={<InboxRailPrivacy />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Toaster />
    </Router>
  )
}

export default App
