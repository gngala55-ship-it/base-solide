import Header from './components/Header'
import Hero from './components/Hero'

function App() {
  return (
    // add top padding to prevent content being hidden under the fixed header
    <main className="min-h-screen pt-16 md:pt-20">
      <Header />
      <Hero />
    </main>
  );
}

export default App;
