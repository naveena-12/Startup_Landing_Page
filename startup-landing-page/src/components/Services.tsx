import React from 'react';
import { FiTrendingUp, FiSearch, FiMail, FiCamera, FiPenTool, FiBarChart2 } from 'react-icons/fi';
import type { Service } from '../types';  // Added 'type' keyword

const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: 'Social Media Marketing',
      description: 'Engage your audience across all major social platforms with targeted campaigns.',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: <FiSearch className="w-8 h-8" />,
      title: 'SEO Optimization',
      description: 'Improve your search rankings and drive organic traffic to your website.',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: <FiMail className="w-8 h-8" />,
      title: 'Email Marketing',
      description: 'Convert leads into customers with personalized email campaigns.',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: <FiCamera className="w-8 h-8" />,
      title: 'Content Creation',
      description: 'Create engaging videos, graphics, and copy that tells your brand story.',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: <FiPenTool className="w-8 h-8" />,
      title: 'Brand Strategy',
      description: 'Develop a unique brand identity that resonates with your target audience.',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: <FiBarChart2 className="w-8 h-8" />,
      title: 'Analytics & Reporting',
      description: 'Data-driven insights to optimize your marketing ROI.',
      color: 'bg-indigo-100 text-indigo-600',
    },
  ];

  return (
    <section id="services" className="bg-gray-50">
      <div className="section-container">
        <h2 className="section-title">
          Our <span className="text-primary">Services</span>
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We offer comprehensive digital marketing solutions tailored to your business needs
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className={`${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;