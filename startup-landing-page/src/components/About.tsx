import React from 'react';
import { FiUsers, FiTarget, FiHeart, FiGlobe } from 'react-icons/fi';
import type { Feature } from '../types';

const About: React.FC = () => {
  const features: Feature[] = [
    {
      icon: <FiUsers className="w-6 h-6" />,  // Simple JSX syntax
      title: 'Expert Team',
      description: 'Our team consists of industry veterans with years of experience',
    },
    {
      icon: <FiTarget className="w-6 h-6" />,
      title: 'Data-Driven',
      description: 'We make decisions based on real data and analytics',
    },
    {
      icon: <FiHeart className="w-6 h-6" />,
      title: 'Client Focused',
      description: 'Your success is our success - we prioritize your goals',
    },
    {
      icon: <FiGlobe className="w-6 h-6" />,
      title: 'Global Reach',
      description: 'We help businesses expand their reach worldwide',
    },
  ];

  // Rest of the component remains the same...
  return (
    <section id="about">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              We're More Than Just a{' '}
              <span className="text-primary">Marketing Agency</span>
            </h2>
            
            <p className="text-gray-600 mb-8 text-lg">
              Founded in 2020, DigiStart has helped over 500 businesses transform 
              their digital presence. We combine creativity with data-driven strategies 
              to deliver exceptional results for our clients.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 bg-primary/10 text-primary p-2 rounded-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-blue-600 transform hover:scale-105 transition-all duration-300">
              Learn More About Us
            </button>
          </div>
          
          {/* Right Column - Image/Stats */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Client Satisfaction</span>
                    <span>98%</span>
                  </div>
                  <div className="h-2 bg-white/30 rounded-full">
                    <div className="h-2 bg-white rounded-full w-[98%]"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Project Success Rate</span>
                    <span>95%</span>
                  </div>
                  <div className="h-2 bg-white/30 rounded-full">
                    <div className="h-2 bg-white rounded-full w-[95%]"></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Repeat Business</span>
                    <span>85%</span>
                  </div>
                  <div className="h-2 bg-white/30 rounded-full">
                    <div className="h-2 bg-white rounded-full w-[85%]"></div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-sm opacity-90">Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">50+</div>
                  <div className="text-sm opacity-90">Experts</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">5+</div>
                  <div className="text-sm opacity-90">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;