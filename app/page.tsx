'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { Building2, Home as HomeIcon, Paintbrush, Hammer, Clock, Award, Users, CheckCircle, Star, ArrowRight } from 'lucide-react';

export default function Home() {
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  const nextProject = () => {
    setCurrentProjectIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProjectIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  };
  const services = [
    {
      icon: <HomeIcon className="h-8 w-8" />,
      title: 'Residential Construction',
      description: 'Quality homes built with precision and care for your family',
    },
    {
      icon: <Building2 className="h-8 w-8" />,
      title: 'Commercial Construction',
      description: 'Modern commercial spaces designed for business success',
    },
    {
      icon: <Paintbrush className="h-8 w-8" />,
      title: 'Interior Design',
      description: 'Creative interior solutions that reflect your style',
    },
    {
      icon: <Hammer className="h-8 w-8" />,
      title: 'Turnkey Projects',
      description: 'Complete end-to-end project management and execution',
    },
  ];

  const features = [
    { icon: <Clock className="h-8 w-8" />, title: 'Timely Delivery', description: 'Projects completed on schedule' },
    { icon: <Award className="h-8 w-8" />, title: 'Quality Assurance', description: 'Premium materials and workmanship' },
    { icon: <Users className="h-8 w-8" />, title: 'Expert Team', description: 'Skilled professionals at your service' },
    { icon: <CheckCircle className="h-8 w-8" />, title: 'Licensed & Insured', description: 'Fully certified and compliant' },
  ];

  const projects = [
    { title: 'Project 1', category: 'Residential', image: '/Project_1.jpeg' },
    { title: 'Project 2', category: 'Residential', image: '/Project_2.jpeg' },
    { title: 'Project 3', category: 'Residential', image: '/Project_3.jpeg' },
    { title: 'Project 4', category: 'Commercial', image: '/Project_4.jpeg' },
    { title: 'Project 5', category: 'Commercial', image: '/Project_5.jpeg' },
    { title: 'Project 6', category: 'Interior', image: '/Project_6.jpeg' },
    { title: 'Project 7', category: 'Interior', image: '/Project_7.jpeg' },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Homeowner',
      content: 'Duvi Designs transformed our dream home into reality. Their attention to detail and professionalism is outstanding.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Business Owner',
      content: 'Excellent work on our commercial project. The team was professional, timely, and delivered beyond expectations.',
      rating: 5,
    },
    {
      name: 'Arun Patel',
      role: 'Property Developer',
      content: 'Best construction company in Bengaluru. Quality work, transparent pricing, and great communication throughout.',
      rating: 5,
    },
  ];

  return (
    <div className="pt-20">
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center bg-gradient-to-r from-[#1e3a8a] to-[#1e40af]">
        <div className="absolute inset-0 bg-black/40"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        ></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Building Your Dreams Into Reality
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl mb-8 text-gray-200"
          >
            Premium Construction Services in Bagalur, Yelahanka, North Bengaluru
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="bg-[#f59e0b] text-white px-8 py-3 rounded-md hover:bg-[#d97706] transition-colors text-lg font-medium"
            >
              Get Quote
            </Link>
            <Link
              href="/projects"
              className="bg-white text-[#1e3a8a] px-8 py-3 rounded-md hover:bg-gray-100 transition-colors text-lg font-medium"
            >
              View Projects
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-6">
                Welcome to Duvi Designs and Construction
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                With years of experience in the construction industry, Duvi Designs and Construction has established itself as a trusted name in Bagalur, Yelahanka, and across North Bengaluru. We specialize in creating exceptional residential and commercial spaces that exceed expectations.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our commitment to quality, innovation, and customer satisfaction has made us the preferred choice for construction and interior design services in the region.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center text-[#f59e0b] font-medium hover:text-[#d97706] transition-colors"
              >
                Learn More About Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-[400px] rounded-lg overflow-hidden shadow-xl"
            >
              <img
                src="https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Construction site"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive construction solutions tailored to your needs
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-[#f59e0b] mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-[#1e3a8a] mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block bg-[#f59e0b] text-white px-8 py-3 rounded-md hover:bg-[#d97706] transition-colors font-medium"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Your trusted partner for quality construction and design
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-[#f59e0b] mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-[#1e3a8a] mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Featured Projects</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Showcasing our excellence in construction and design
            </p>
          </motion.div>
          {/* Projects Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-lg">
              <motion.div
                className="flex"
                animate={{ x: `-${currentProjectIndex * 100}%` }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {projects.map((project, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="relative h-80 md:h-96 overflow-hidden bg-gray-200">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-start p-6">
                        <div className="text-white">
                          <p className="text-sm font-medium text-[#f59e0b] mb-2">{project.category}</p>
                          <h3 className="text-2xl md:text-3xl font-bold">{project.title}</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevProject}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextProject}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentProjectIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentProjectIndex ? 'bg-[#f59e0b]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="inline-block bg-[#f59e0b] text-white px-8 py-3 rounded-md hover:bg-[#d97706] transition-colors font-medium"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Client Testimonials</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              What our satisfied clients say about us
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-50 p-6 rounded-lg"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#f59e0b] text-[#f59e0b]" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">&quot;{testimonial.content}&quot;</p>
                <div>
                  <p className="font-semibold text-[#1e3a8a]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#1e3a8a] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl mb-8 text-gray-200">
              Get in touch with us today for a free consultation and quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-[#f59e0b] text-white px-8 py-3 rounded-md hover:bg-[#d97706] transition-colors text-lg font-medium"
              >
                Contact Us Now
              </Link>
              <a
                href="tel:+918722002003"
                className="bg-white text-[#1e3a8a] px-8 py-3 rounded-md hover:bg-gray-100 transition-colors text-lg font-medium"
              >
                Call Us Today
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
