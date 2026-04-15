const Footer = () => {
  return (
    <footer id="contact" className="pt-20 pb-10 border-t border-white/5 bg-dark-900 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 mb-16">
          
          <div className="text-center md:text-left max-w-sm">
            <h2 className="text-3xl font-bold font-['Space_Grotesk'] mb-4">
              Let's work <span className="text-primary-400">together.</span>
            </h2>
            <p className="text-gray-400 mb-6">
              I'm currently seeking new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <a href="mailto:hamsamanjunthahamsa@gmail.com" className="btn-primary">
              Say Hello
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full md:w-auto text-center sm:text-left">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">Contact Info</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center justify-center sm:justify-start gap-2 hover:text-primary-300 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <a href="mailto:hamsamanjunthahamsa@gmail.com">hamsamanjunthahamsa@gmail.com</a>
                </li>
                <li className="flex items-center justify-center sm:justify-start gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  8310411134
                </li>
                <li className="flex items-center justify-center sm:justify-start gap-2">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  Bangalore, Karnataka 560057
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-white">Social</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="https://linkedin.com/in/hamsa-m-b7900a397" target="_blank" rel="noopener noreferrer" className="hover:text-primary-300 transition-colors flex items-center justify-center sm:justify-start gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Hamsa M. All rights reserved.</p>
          <p>
            Designed & Built with <span className="text-primary-500">React</span> & <span className="text-primary-500">Tailwind</span>
          </p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
