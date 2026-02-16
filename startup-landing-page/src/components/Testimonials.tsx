import React from 'react';
import { FiStar } from 'react-icons/fi';
import type { Testimonial } from '../types';  // Added 'type' keyword

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart',
      content: 'DigiStart transformed our online presence completely. Their team is professional, creative, and delivered beyond our expectations.',
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=1',
    },
    {
      name: 'Michael Chen',
      role: 'Marketing Director, GrowthCo',
      content: 'The ROI we\'ve seen from their SEO and social media campaigns has been incredible. Highly recommended!',
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=2',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, EcoStyle',
      content: 'Working with DigiStart feels like having an in-house marketing team. They truly care about our success.',
      rating: 5,
      image: 'https://i.pravatar.cc/150?img=3',
    },
  ];

  return (
    <section id="testimonials" className="bg-gray-50">
      <div className="section-container">
        <h2 className="section-title">
          What Our <span className="text-primary">Clients Say</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Content */}
              <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
              
              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Trusted by companies */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-8">Trusted by innovative companies</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50">
            {['Company 1', 'Company 2', 'Company 3', 'Company 4'].map((company, index) => (
              <div key={index} className="text-xl font-bold text-gray-400">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;