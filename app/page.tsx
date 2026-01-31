'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle,
  Calendar,
  ArrowRight,
  Menu,
  X,
  ChevronRight
} from 'lucide-react'

const services = [
  {
    title: 'General Dentistry',
    description: 'Complete family dental care including cleanings, exams, and fillings.',
    icon: '🦷'
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, whitening, and bonding.',
    icon: '✨'
  },
  {
    title: 'Emergency Care',
    description: 'Same-day emergency appointments when you need us most.',
    icon: '🚨'
  },
  {
    title: 'Sedation Dentistry',
    description: 'Comfortable, anxiety-free dental experience for all ages.',
    icon: '😌'
  }
]

const reviews = [
  {
    text: "An exceptional dental experience from start to finish! Dr. Grossman and his team are fantastic.",
    author: "Google Review",
    rating: 5
  },
  {
    text: "This was the best client experience I have had in a dental office. Dr. Corey explained everything thoroughly.",
    author: "Google Review",
    rating: 5
  },
  {
    text: "The staff are always aware of our comfort during visits. Dr. Corey got our family through dental emergencies with calm.",
    author: "Google Review",
    rating: 5
  }
]

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <span className="font-heading text-2xl font-bold text-gray-900">
                Still Waters<span className="text-warm-500"> Dental</span>
              </span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-600 hover:text-warm-500 transition-colors">Services</a>
              <a href="#reviews" className="text-gray-600 hover:text-warm-500 transition-colors">Reviews</a>
              <a href="#about" className="text-gray-600 hover:text-warm-500 transition-colors">About</a>
              <a href="#contact" className="text-gray-600 hover:text-warm-500 transition-colors">Contact</a>
              <button className="btn-primary">
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-4">
              <a href="#services" className="block text-gray-600">Services</a>
              <a href="#reviews" className="block text-gray-600">Reviews</a>
              <a href="#about" className="block text-gray-600">About</a>
              <a href="#contact" className="block text-gray-600">Contact</a>
              <button className="btn-primary w-full">Book Now</button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 min-h-screen flex items-center bg-gradient-to-br from-warm-50 via-white to-primary-50">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-warm-200 rounded-full opacity-50 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-200 rounded-full opacity-50 blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-2 text-warm-600 font-medium mb-4">
                <Star size={20} fill="currentColor" />
                <span>Trusted by Georgetown families since 2015</span>
              </div>
              
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                A Dentist That
                <span className="text-warm-500"> Feels Like Home</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Welcome to Still Waters Dental Group — where modern dentistry meets warmth and genuine care. 
                Dr. Corey, Dr. Grossman, and our team treat you like family, not just a patient.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="btn-primary">
                  <Calendar className="mr-2" size={20} />
                  Book Appointment
                </button>
                <button className="btn-secondary">
                  <Phone className="mr-2" size={20} />
                  Call (905) 702-9744
                </button>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  <span>Direct Billing</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  <span>Emergency Same-Day</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-500 mr-2" size={16} />
                  <span>Family Owned</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-3xl shadow-2xl p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-warm-100 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🦷</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Dr. Corey & Dr. Grossman</h3>
                    <p className="text-gray-500">Your Georgetown Dentists</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center p-4 bg-warm-50 rounded-xl">
                    <Clock className="text-warm-500 mr-4" size={24} />
                    <div>
                      <p className="font-medium text-gray-900">Mon-Fri: 8am - 6pm</p>
                      <p className="text-sm text-gray-500">Sat: 9am - 4pm</p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-primary-50 rounded-xl">
                    <MapPin className="text-primary-500 mr-4" size={24} />
                    <div>
                      <p className="font-medium text-gray-900">Georgetown, Ontario</p>
                      <p className="text-sm text-gray-500">Conveniently located</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 pt-6 border-t">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="text-yellow-400 mr-1" size={20} fill="currentColor" />
                      <Star className="text-yellow-400 mr-1" size={20} fill="currentColor" />
                      <Star className="text-yellow-400 mr-1" size={20} fill="currentColor" />
                      <Star className="text-yellow-400 mr-1" size={20} fill="currentColor" />
                      <Star className="text-yellow-400 mr-1" size={20} fill="currentColor" />
                      <span className="ml-2 text-sm text-gray-500">500+ reviews</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">Complete Dental Care for Your Family</h2>
            <p className="section-subtitle">
              From routine cleanings to emergency care, we provide comprehensive services in one comfortable location.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="btn-secondary">
              View All Services
              <ArrowRight className="ml-2" size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-warm-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Star className="text-yellow-400" size={32} fill="currentColor" />
              <span className="text-2xl font-bold text-gray-900">5.0</span>
              <span className="text-gray-500">on Google</span>
            </div>
            <h2 className="section-title mb-4">What Our Patients Say</h2>
            <p className="section-subtitle">
              Don't just take our word for it — hear from the families who trust us with their smiles.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <div className="flex mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400" size={20} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{review.text}"</p>
                <p className="text-sm font-medium text-gray-900">— {review.author}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="https://g.co/kgs/XYZ123" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-warm-600 font-medium hover:text-warm-700"
            >
              Read more reviews on Google
              <ChevronRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">Meet Your Georgetown Dental Family</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                At Still Waters Dental Group, we believe that going to the dentist should be something you look forward to — not dread. That's why we've created an environment where comfort, trust, and excellence come together.
              </p>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                Dr. Corey and Dr. Grossman have been serving Georgetown and Halton Hills families for years, building lasting relationships one smile at a time. Our team genuinely cares about each patient, taking time to explain treatments and ensure you're completely comfortable.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  'Gentle, patient-centered care',
                  'Modern, comfortable office',
                  'Family-friendly environment',
                  'Same-day emergency appointments'
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-700">
                    <CheckCircle className="text-green-500 mr-3" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-warm-100 to-primary-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🦷</div>
                  <p className="font-heading text-2xl font-bold text-gray-900">Your Smile</p>
                  <p className="text-gray-600">Our Priority</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-warm-500 to-warm-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience Dental Care That Feels Like Home?
          </h2>
          <p className="text-xl text-warm-100 mb-8">
            Book your appointment today and join the Still Waters family.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-warm-600 px-8 py-4 rounded-full font-semibold hover:bg-warm-50 transition-colors flex items-center justify-center">
              <Calendar className="mr-2" size={20} />
              Book Online
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center justify-center">
              <Phone className="mr-2" size={20} />
              Call (905) 702-9744
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="section-title mb-6">Visit Our Georgetown Office</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Conveniently located in Georgetown, Ontario with easy parking and accessible facilities.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="text-warm-500 mt-1 mr-4" size={24} />
                  <div>
                    <p className="font-medium text-gray-900">Address</p>
                    <p className="text-gray-600">Georgetown, Ontario</p>
                    <p className="text-sm text-gray-500">(Exact address available upon booking)</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="text-warm-500 mt-1 mr-4" size={24} />
                  <div>
                    <p className="font-medium text-gray-900">Phone</p>
                    <p className="text-gray-600">(905) 702-9744</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="text-warm-500 mt-1 mr-4" size={24} />
                  <div>
                    <p className="font-medium text-gray-900">Hours</p>
                    <p className="text-gray-600">Mon-Fri: 8am - 6pm</p>
                    <p className="text-gray-600">Sat: 9am - 4pm</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-warm-50 rounded-3xl p-8">
              <h3 className="font-semibold text-xl text-gray-900 mb-6">Request an Appointment</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-warm-500 focus:ring-2 focus:ring-warm-200 outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-warm-500 focus:ring-2 focus:ring-warm-200 outline-none transition-all"
                    placeholder="(905) XXX-XXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date</label>
                  <input 
                    type="date" 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-warm-500 focus:ring-2 focus:ring-warm-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message (optional)</label>
                  <textarea 
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-warm-500 focus:ring-2 focus:ring-warm-200 outline-none transition-all"
                    rows={3}
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Request Appointment
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <span className="font-heading text-2xl font-bold">
                Still Waters<span className="text-warm-500"> Dental</span>
              </span>
              <p className="text-gray-400 mt-4">
                Exceptional dental care for Georgetown families since 2015.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-warm-500 transition-colors">Services</a></li>
                <li><a href="#reviews" className="hover:text-warm-500 transition-colors">Reviews</a></li>
                <li><a href="#about" className="hover:text-warm-500 transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-warm-500 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <Phone className="mr-2" size={16} />
                  (905) 702-9744
                </li>
                <li>Georgetown, Ontario</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} Still Waters Dental Group. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
