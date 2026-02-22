'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Home as HomeIcon, Building2, Paintbrush, Hammer, Wrench, PencilRuler, Castle, CheckCircle, ArrowRight } from 'lucide-react';

export default function Services() {
  const mainServices = [
    {
      icon: <HomeIcon className="h-12 w-12" />,
      title: 'Residential Construction',
      description: 'Build your dream home with our expert residential construction services. From single villas to apartment complexes, we handle projects of all scales with precision.',
      features: ['Modern designs', 'Quality materials', 'Timely delivery', 'Budget-friendly'],
    },
    {
      icon: <Building2 className="h-12 w-12" />,
      title: 'Commercial Construction',
      description: 'Professional commercial spaces designed for business success. We specialize in offices, retail spaces, and industrial facilities.',
      features: ['Modern infrastructure', 'Safety compliance', 'Efficient planning', 'Premium finish'],
    },
    {
      icon: <Hammer className="h-12 w-12" />,
      title: 'Turnkey Projects',
      description: 'Complete end-to-end project management from concept to completion. We handle everything so you can focus on your business.',
      features: ['Full responsibility', 'Transparent pricing', 'Quality guarantee', 'On-time delivery'],
    },
    {
      icon: <Paintbrush className="h-12 w-12" />,
      title: 'Interior Design & Execution',
      description: 'Transform your spaces with our creative interior design solutions. We blend aesthetics with functionality.',
      features: ['Creative designs', 'Premium materials', 'Expert execution', 'Personalized touch'],
    },
    {
      icon: <Wrench className="h-12 w-12" />,
      title: 'Renovation & Remodeling',
      description: 'Breathe new life into your existing spaces. Our renovation services include complete modernization and structural improvements.',
      features: ['Modern upgrades', 'Minimal disruption', 'Expert craftsmanship', 'Quality assurance'],
    },
    {
      icon: <PencilRuler className="h-12 w-12" />,
      title: 'Architectural Planning & Design',
      description: 'Professional architectural services including planning, design, and structural consultation for all project types.',
      features: ['Expert architects', 'Regulatory compliance', 'Sustainable designs', 'Innovative solutions'],
    },
  ];

  const additionalServices = [
    { title: 'Villa & Independent House Construction', icon: <Castle className="h-8 w-8" /> },
    { title: 'Landscaping & Outdoor Design', icon: <HomeIcon className="h-8 w-8" /> },
    { title: 'Site Preparation & Foundation', icon: <Hammer className="h-8 w-8" /> },
    { title: 'Quality Control & Testing', icon: <CheckCircle className="h-8 w-8" /> },
  ];

  return (
    <div className="pt-20">
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-r from-[#1e3a8a] to-[#1e40af]">
        <div className="absolute inset-0 bg-black/40"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        ></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200"
          >
            Comprehensive construction solutions for every need
          </motion.p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {mainServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="text-[#f59e0b] mb-4">{service.icon}</div>
                    <h3 className="text-3xl font-bold text-[#1e3a8a] mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <div className="space-y-3">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-[#f59e0b] flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`relative h-[350px] rounded-lg overflow-hidden shadow-xl ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <img
                      src={[
                        'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
                        'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800',
                        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
                        'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
                        'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800',
                        'https://images.pexels.com/photos/1454496/pexels-photo-1454496.jpeg?auto=compress&cs=tinysrgb&w=800',
                      ][index]}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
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
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-4">Additional Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Beyond our main offerings, we provide specialized services to ensure complete project success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className="text-[#f59e0b] mb-4 flex justify-center">{service.icon}</div>
                <h4 className="text-lg font-semibold text-[#1e3a8a]">{service.title}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] text-white p-8 md:p-12 rounded-lg"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Our Services?</h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-[#f59e0b] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Experienced Team</h4>
                  <p className="text-gray-200">Over a decade of expertise in construction and design</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-[#f59e0b] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Quality Materials</h4>
                  <p className="text-gray-200">Premium materials used in all projects</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-[#f59e0b] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">On-Time Delivery</h4>
                  <p className="text-gray-200">We meet deadlines and respect your timeline</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-[#f59e0b] flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Transparent Pricing</h4>
                  <p className="text-gray-200">Clear pricing with no hidden costs</p>
                </div>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center bg-[#f59e0b] text-white px-8 py-3 rounded-md hover:bg-[#d97706] transition-colors font-medium"
            >
              Request a Quote <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
