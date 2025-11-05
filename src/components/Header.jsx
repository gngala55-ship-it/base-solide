function Header() {
  return (
  <header className="fixed inset-x-0 top-0 w-full bg-white/80 backdrop-blur-sm py-3 md:py-4 border-b border-white/10 z-50">
      <nav className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <a href="/" className="inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" style={{color: '#3B37FF'}}>
            <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.08 3.11H5.77L6.85 7zM19 17H5v-5h14v5z"/>
            <circle cx="7.5" cy="14.5" r="1.5"/>
            <circle cx="16.5" cy="14.5" r="1.5"/>
          </svg>
            <span className="text-base font-semibold text-gray-900">Car Rental</span>
          </a>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-5">
          <a href="#" className="text-sm text-gray-700 hover:text-primary transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded">Home</a>
          <a href="#" className="text-sm text-gray-700 hover:text-primary transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded">Vehicles</a>
          <a href="#" className="text-sm text-gray-700 hover:text-primary transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded">Details</a>
          <a href="#" className="text-sm text-gray-700 hover:text-primary transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded">About Us</a>
          <a href="#" className="text-sm text-gray-700 hover:text-primary transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded">Contact</a>
        </div>

        {/* Phone Number */}
        <div className="flex items-center gap-3">
          <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z"/>
          </svg>
          <a href="tel:+9662671659" className="text-sm font-medium text-gray-800 transition-colors duration-150 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded">+966 267 1659</a>
        </div>
      </nav>
    </header>
  );
}

export default Header;