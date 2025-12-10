import { Routes, Route } from "react-router-dom"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { Steps } from "@/components/Steps"
import { Footer } from "@/components/Footer"
import { SearchPage } from "@/components/SearchPage"
import { HowItWorks } from "@/components/HowItWorks"
import { Legislation } from "@/components/Legislation"
import { FAQ } from "@/components/FAQ"
import { Contact } from "@/components/Contact"
import { BookingPage } from "@/components/BookingPage"
import { useNavigate } from "react-router-dom"

function HomePage() {
  const navigate = useNavigate()
  return (
    <>
      <Hero onSearch={() => navigate('/search')} />
      <Features />
      <Steps />
    </>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/comment-ca-marche" element={<HowItWorks />} />
          <Route path="/legislation" element={<Legislation />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/booking" element={<BookingPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
