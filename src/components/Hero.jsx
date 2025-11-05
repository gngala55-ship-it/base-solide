function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary to-primary-600 min-h-[640px] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          {/* Left Content */}
          <div className="flex-1 text-white max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-3 leading-tight">
              Experience the road
              <br />like never before
            </h1>
            <p className="text-base md:text-lg text-white/90 mb-6 max-w-xl">
              Anywhere, anytime car rental. Find the perfect vehicle near you and hit the road in minutes.
            </p>
            <div className="flex items-center gap-3">
              <button className="px-6 md:px-8 py-2.5 bg-white text-primary font-medium rounded-full shadow transition-shadow duration-150 hover:shadow-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40">View all cars</button>
              <a href="#" className="px-4 py-2.5 border border-white/30 text-white rounded-full text-sm hover:bg-white/10 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30">Learn more</a>
            </div>
          </div>

          {/* Right Form */}
          <div className="w-full md:w-96">
            <div className="bg-white p-5 rounded-xl shadow-card transition-transform duration-150 hover:translate-y-[-4px] focus-within:translate-y-0">
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Book your car</h3>
              <form className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Location</label>
                  <select className="w-full p-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20">
                    <option>Select location</option>
                    <option>City Center</option>
                    <option>Airport</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Pick up</label>
                    <input type="date" className="w-full p-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Return</label>
                    <input type="date" className="w-full p-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/20" />
                  </div>
                </div>
                <button className="w-full py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent-600 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30">Book now</button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Icons */}
        <div className="flex justify-center mt-12 space-x-12">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-white/10 rounded-full">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
              </svg>
            </div>
            <span className="text-xs text-white">Availability</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-white/10 rounded-full">
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8z"/>
              </svg>
            </div>
            <span className="text-xs text-white">Savings</span>
          </div>
        </div>
      </div>
    </section>
  );
}


export default Hero;