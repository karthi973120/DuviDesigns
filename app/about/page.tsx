'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Award, Users, Clock } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center bg-gradient-to-r from-[#1e3a8a] to-[#1e40af]">
        <div className="absolute inset-0 bg-black/40"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(/duvi_bgimage.png)',
          }}
        ></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200"
          >
            Building dreams with quality, innovation, and trust
          </motion.p>
        </div>
      </section>

      {/* Company Description */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-6">
              Who We Are
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
          >
            <p className="mb-6">
              Duvi Designs and Construction is a leading construction company in Bagalur, Bengaluru, offering residential and commercial construction, interior design, renovation, and turnkey project solutions.
            </p>
            <p className="mb-6">
              We provide quality workmanship, modern designs, and on-time project delivery tailored to client requirements.
            </p>
            <p className="mb-6">
              Our experienced team ensures every project is handled with professionalism, transparency, and a commitment to excellence.
            </p>
            <p className="mb-6">
              Serving Bagalur, Yelahanka, and North Bangalore, we are trusted for reliable, innovative, and customer-focused construction services.
            </p>
            <p>
              From concept to completion, Duvi delivers spaces that inspire and meet the highest standards of safety and design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-3 gap-8"
          >
            <div className="text-center">
              <Award className="h-12 w-12 text-[#f59e0b] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-[#1e3a8a] mb-2">Quality First</h3>
              <p className="text-gray-600">Premium materials and expert craftsmanship</p>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 text-[#f59e0b] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-[#1e3a8a] mb-2">Experienced Team</h3>
              <p className="text-gray-600">Skilled professionals with years of expertise</p>
            </div>
            <div className="text-center">
              <Clock className="h-12 w-12 text-[#f59e0b] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-[#1e3a8a] mb-2">On-Time Delivery</h3>
              <p className="text-gray-600">Reliable timelines and project management</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Owner Details */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-6">
              Meet Our Owner
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-50 rounded-lg p-8 text-center"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-[#1e3a8a] mb-2">Vidya Rani DK</h3>
              <p className="text-gray-600 text-lg">Founder & Director</p>
            </div>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
              <a
                href="tel:+918722002003"
                className="flex items-center space-x-2 text-[#1e3a8a] hover:text-[#f59e0b] transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>+91 8722002003</span>
              </a>
              <div className="flex items-center space-x-2 text-gray-600">
                <MapPin className="h-5 w-5" />
                <span>Bagalur, Bengaluru</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-[#1e3a8a]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-gray-200 text-lg mb-8">
              Contact us today for a free consultation and quote.
            </p>
            <a
              href="/contact"
              className="inline-block bg-[#f59e0b] text-white px-8 py-3 rounded-md hover:bg-[#d97706] transition-colors font-medium"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}