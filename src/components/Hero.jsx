const Hero = () => {
  return (
    <section id="about" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 container mx-auto max-w-6xl flex flex-col-reverse md:flex-row items-center gap-12 relative z-10">
      
      <div className="flex-1 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
          Available for Work
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold font-['Space_Grotesk'] leading-tight mb-6 animate-fade-in-up delay-100">
          Hi, I'm <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-indigo-400 to-purple-400">
            Hamsa M
          </span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl text-gray-300 font-medium mb-6 animate-fade-in-up delay-200">
          Front-end & Back-end Developer
        </h2>
        
        <p className="text-gray-400 text-lg max-w-2xl mx-auto md:mx-0 mb-10 leading-relaxed animate-fade-in-up delay-300">
          Engineer with a Bachelor of Engineering in Information Science and Engineering. 
          Skilled in delivering high-quality software solutions, focusing on projects that 
          improve user experience and optimize performance.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start animate-fade-in-up delay-400">
          <a href="#projects" className="btn-primary w-full sm:w-auto justify-center">
            View My Work
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <a href="https://linkedin.com/in/hamsa-m-b7900a397" target="_blank" rel="noopener noreferrer" className="btn-outline w-full sm:w-auto justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            LinkedIn
          </a>
        </div>
      </div>

      <div className="flex-1 relative animate-fade-in">
        {/* Decorative elements behind potentially a photo/graphic */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-purple-600 rounded-[40px] blur-3xl opacity-20 transform rotate-6"></div>
        <div className="relative aspect-square max-w-md mx-auto group">
          <div className="absolute inset-0 bg-dark-700 border border-white/10 rounded-[40px] rotate-3 transition-transform group-hover:rotate-6 duration-500"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-dark-800 to-dark-900 border border-white/20 rounded-[40px] flex items-center justify-center overflow-hidden z-10 transition-transform group-hover:-translate-y-2 group-hover:translate-x-2 duration-500">
             {/* Replace with actual photo later, currently a placeholder graphic */}
            <div className="text-center p-8">
              <div className="text-6xl mb-4 text-primary-400 font-['Space_Grotesk'] font-bold">&lt;/&gt;</div>
              <p className="text-gray-400 font-mono text-sm">Building digital <br/>experiences</p>
            </div>
          </div>
          
          {/* Floating badges */}
          <div className="absolute -left-6 top-1/4 z-20 badge bg-dark-800 border-white/10 shadow-xl py-2 px-4 animate-float">
            <span>💻 Front-end</span>
          </div>
          <div className="absolute -right-4 bottom-1/3 z-20 badge bg-dark-800 border-white/10 shadow-xl py-2 px-4 animate-float delay-300">
            <span>⚙️ Back-end</span>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
