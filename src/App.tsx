import React, { useState, useEffect } from 'react';
import { Play, Upload, Film, Heart, Star, Check, Shield, Smartphone, Users } from 'lucide-react';
import FileUpload from './components/FileUpload';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'upload'>('home');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  const testimonials = [
    {
      quote: "We laughed, we cried, and it sparked something fresh in our family. The film captured not just moments, but the feeling of being together.",
      author: "Sarah Chen",
      location: "Portland, OR"
    },
    {
      quote: "My grandmother's stories came alive in ways I never imagined. This isn't just a video—it's a piece of our family's soul.",
      author: "Michael Torres",
      location: "Austin, TX"
    },
    {
      quote: "The celebration of life film helped us remember Dad's laughter instead of just our loss. Pure healing.",
      author: "Jennifer Wilson",
      location: "Denver, CO"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  if (currentPage === 'upload') {
    return <FileUpload />;
  }

  return (
    <div className="bg-gray-900 text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Company Logo/Name */}
        <div className="absolute top-8 left-8 z-20">
          <div className="text-4xl tracking-wide dm-serif-text-regular">
            <span className="text-white">Joya</span> <span className="text-amber-400">Studios</span>
          </div>
        </div>
        
        {/* Video Background */}
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
            alt="Happy family enjoying time together"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          
          <h1 className="text-6xl md:text-7xl dm-serif-text-regular mb-6 leading-tight">
            Cinematic <span className="text-amber-400">Memories</span>
            <br />
            <span className="text-4xl md:text-5xl">Forever Yours</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 font-light leading-relaxed max-w-3xl">
            We transform your photos and stories into films crafted with creativity, AI, and heartfelt intention.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => setCurrentPage('upload')}
              className="bg-amber-500 hover:bg-amber-400 text-black px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Get Started
            </button>
            <button className="border-2 border-white/30 hover:border-white text-white px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-white/10 backdrop-blur-sm">
              See Examples
            </button>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-24 bg-gray-800" id="services" data-animate>
        <div className="container mx-auto px-6">
          <h2 className="text-5xl dm-serif-text-regular text-center mb-4">What We Offer</h2>
          <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Three distinct approaches to preserve your most precious moments
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Silverado */}
            <div className={`group cursor-pointer transition-all duration-700 transform ${isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group-hover:scale-105 h-[500px] flex flex-col">
                <div className="h-64 bg-gradient-to-br from-blue-400 to-blue-600 relative overflow-hidden flex-shrink-0">
                  <img 
                    src="/i-remember-silverado.png" 
                    alt="Silverado memories and adventures" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <h3 className="text-2xl font-bold mb-4 text-amber-400">Silverado</h3>
                  <p className="text-blue-100 mb-4 leading-relaxed text-lg">
                    Celebrate the adventures you're still writing.
                  </p>
                  <p className="text-sm text-blue-200 leading-relaxed">
                    Active, lively visuals that capture the energy and joy of life's ongoing journey.
                  </p>
                </div>
              </div>
            </div>

            {/* Memory Care */}
            <div className={`group cursor-pointer transition-all duration-700 transform delay-200 ${isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group-hover:scale-105 h-[500px] flex flex-col">
                <div className="h-64 bg-gradient-to-br from-green-400 to-green-600 relative overflow-hidden flex-shrink-0">
                  <img 
                    src="/i-remember-mem_care.png" 
                    alt="Elderly hands gently holding a faded photograph, emphasizing tender connection with cherished memories" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent"></div>
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <h3 className="text-2xl font-bold mb-4 text-amber-400">Memory Care</h3>
                  <p className="text-green-100 mb-4 leading-relaxed text-lg">
                    Comfort through familiarity.
                  </p>
                  <p className="text-sm text-green-200 leading-relaxed">
                    Gentle, soothing visuals designed to provide peace and connection through cherished memories.
                  </p>
                </div>
              </div>
            </div>

            {/* Celebration of Life */}
            <div className={`group cursor-pointer transition-all duration-700 transform delay-400 ${isVisible.services ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group-hover:scale-105 h-[500px] flex flex-col">
                <div className="h-64 bg-gradient-to-br from-purple-400 to-purple-600 relative overflow-hidden flex-shrink-0">
                  <img 
                    src="/i-remember-cel_of_life.png" 
                    alt="Celebration of life moments and memories" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent"></div>
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <h3 className="text-2xl font-bold mb-4 text-amber-400">Celebration of Life</h3>
                  <p className="text-purple-100 mb-4 leading-relaxed text-lg">
                    A tribute that echoes.
                  </p>
                  <p className="text-sm text-purple-200 leading-relaxed">
                    Elegant, cinematic visuals that honor and celebrate a life beautifully lived.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-24 bg-gray-900" id="why" data-animate>
        <div className="container mx-auto px-6">
          <h2 className="text-5xl dm-serif-text-regular text-center mb-4">Why It Matters</h2>
          <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            We preserve essence, not just imagery
          </p>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            <div className={`text-center group transition-all duration-700 transform ${isVisible.why ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Upload className="w-10 h-10 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Effortless Creation</h3>
              <p className="text-gray-300 leading-relaxed">
                Upload your photos, answer simple prompts, and we craft the rest. No technical expertise required—just your memories and stories.
              </p>
            </div>

            <div className={`text-center group transition-all duration-700 transform delay-200 ${isVisible.why ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Film className="w-10 h-10 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Cinematic Quality</h3>
              <p className="text-gray-300 leading-relaxed">
                Professionally scored, edited, and rendered. Each film receives the same attention as a Hollywood production.
              </p>
            </div>

            <div className={`text-center group transition-all duration-700 transform delay-400 ${isVisible.why ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-10 h-10 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-amber-400">Enduring Keepsakes</h3>
              <p className="text-gray-300 leading-relaxed">
                Share via link, QR code, or download—stories that live on. Your memories become heirlooms for generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Voices */}
      <section className="py-24 bg-gray-800" id="testimonials" data-animate>
        <div className="container mx-auto px-6">
          <h2 className="text-5xl dm-serif-text-regular text-center mb-16">Real Voices</h2>
          
          <div className={`max-w-4xl mx-auto text-center transition-all duration-700 transform ${isVisible.testimonials ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="relative h-48 flex items-center justify-center">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    index === currentTestimonial ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="flex items-center justify-center mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-2xl font-light text-gray-200 mb-8 leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="text-amber-400 font-semibold">
                    {testimonial.author}
                  </div>
                  <div className="text-gray-400">
                    {testimonial.location}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Dots indicator */}
            <div className="flex justify-center space-x-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-amber-400' : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Snippet */}
      <section className="py-24 bg-gray-900" id="demo" data-animate>
        <div className="container mx-auto px-6">
          <h2 className="text-5xl dm-serif-text-regular text-center mb-4">See the Craft</h2>
          <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Visual proof of what we create—moments transformed into cinematic poetry
          </p>
          
          <div className={`grid md:grid-cols-3 gap-8 max-w-6xl mx-auto transition-all duration-700 transform ${isVisible.demo ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            {[
              { title: "Silverado", video: "/sora-vid-silverado.mp4" },
              { title: "Memory Care", video: "https://videos.pexels.com/video-files/4672087/4672087-hd_1920_1080_25fps.mp4" },
              { title: "Celebration", video: "https://videos.pexels.com/video-files/6894806/6894806-hd_1920_1080_25fps.mp4" }
            ].map((demo, index) => (
              <div key={index} className="relative group rounded-2xl overflow-hidden shadow-2xl">
                <video 
                  autoPlay 
                  muted 
                  loop 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                >
                  <source src={index === 0 ? "/sora-vid-silverado.mp4" : index === 1 ? "/sora-vid-mem-care.mp4" : "/sora-vid-cel_of_life.mp4"} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-bold text-white">{demo.title}</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-800" id="process" data-animate>
        <div className="container mx-auto px-6">
          <h2 className="text-5xl dm-serif-text-regular text-center mb-16">How It Works</h2>
          
          <div className={`max-w-5xl mx-auto transition-all duration-700 transform ${isVisible.process ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 text-black font-bold text-2xl group-hover:scale-110 transition-transform duration-300">
                  1
                </div>
                <h3 className="text-2xl font-bold mb-4 text-amber-400">Upload & Tell</h3>
                <p className="text-gray-300 leading-relaxed">
                  Share your photos and tell us about the moment. We listen to every detail that made it special.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-black font-bold text-2xl group-hover:scale-110 transition-transform duration-300">
                  2
                </div>
                <h3 className="text-2xl font-bold mb-4 text-amber-400">We Craft</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our team weaves your story into a film—curating music, transitions, and pacing with cinematic precision.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-black font-bold text-2xl group-hover:scale-110 transition-transform duration-300">
                  3
                </div>
                <h3 className="text-2xl font-bold mb-4 text-amber-400">You Receive</h3>
                <p className="text-gray-300 leading-relaxed">
                  Receive a ready-to-share cinematic keepsake that captures not just what happened, but how it felt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessibility & Trust */}
      <section className="py-24 bg-gray-900" id="trust" data-animate>
        <div className="container mx-auto px-6">
          <div className={`max-w-4xl mx-auto text-center transition-all duration-700 transform ${isVisible.trust ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <h2 className="text-4xl dm-serif-text-regular mb-12">Built with Care</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-green-400">Privacy First</h3>
                <p className="text-gray-400 text-sm">Your memories are sacred. We protect them with enterprise-grade security.</p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Smartphone className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-blue-400">Mobile Optimized</h3>
                <p className="text-gray-400 text-sm">Seamless experience across all devices. Create and share anywhere.</p>
              </div>

              <div className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-purple-400">Inclusive Design</h3>
                <p className="text-gray-400 text-sm">Built for everyone. Accessible, intuitive, and thoughtfully crafted.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Begin */}
      <section className="py-24 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl dm-serif-text-regular mb-6">Ready to Begin?</h2>
          <p className="text-2xl text-gray-400 mb-12 font-light">
            Let your memories shine—start today
          </p>
          
          <div className="max-w-2xl mx-auto">
            <button 
              onClick={() => setCurrentPage('upload')}
              className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black px-12 py-5 rounded-full font-semibold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl mb-8"
            >
              Create Your Film
            </button>
            
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <Check className="w-4 h-4 text-green-400 mr-2" />
                No commitment required
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 text-green-400 mr-2" />
                Professional quality
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 text-green-400 mr-2" />
                Satisfaction guaranteed
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="text-2xl dm-serif-text-regular mb-4 text-amber-400">Cinematic Memories</div>
          <p className="text-gray-500 text-sm">
            Preserving essence, not just imagery.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;