import React from 'react';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  buttonText?: string;
  theme?: 'blue' | 'purple' | 'green';
  image?: React.ReactNode;
}

const HeroSection: React.FC<HeroSectionProps> = ({ title, subtitle, buttonText = "Get Started", theme = 'blue', image }) => {
  const themeClasses = {
    blue: "bg-gradient-to-br from-blue-50 via-white to-blue-50 text-blue-900",
    purple: "bg-gradient-to-br from-purple-50 via-white to-purple-50 text-purple-900",
    green: "bg-gradient-to-br from-emerald-50 via-white to-emerald-50 text-emerald-900",
  };

  const buttonClasses = {
    blue: "bg-blue-600 hover:bg-blue-700 shadow-blue-500/30 text-white",
    purple: "bg-purple-600 hover:bg-purple-700 shadow-purple-500/30 text-white",
    green: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/30 text-white",
  };

  const selectedTheme = themeClasses[theme] || themeClasses.blue;
  const selectedBtn = buttonClasses[theme] || buttonClasses.blue;

  return (
    <div className={`overflow-hidden relative pt-32 pb-24 px-6 border-b border-gray-100 ${selectedTheme}`}>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubemation.png')] opacity-[0.03]"></div>
      
      <div className={`max-w-7xl mx-auto flex flex-col ${image ? 'lg:flex-row items-center gap-12' : 'text-center'}`}>
        <div className={`flex-1 relative z-10 ${!image && 'max-w-4xl mx-auto'}`}>
          <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wide uppercase ${theme === 'blue' ? 'bg-blue-100 text-blue-700' : theme === 'purple' ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-emerald-700'}`}>
            New & Improved
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 mb-10 max-w-2xl font-medium leading-relaxed mx-auto lg:mx-0">
            {subtitle}
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 ${!image && 'justify-center'}`}>
            <button className={`px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 ${selectedBtn}`}>
              {buttonText}
            </button>
            <button className="px-8 py-4 rounded-full font-semibold text-lg text-gray-700 bg-white border border-gray-200 shadow-sm hover:bg-gray-50 hover:shadow-md transition-all">
              Watch Demo
            </button>
          </div>
        </div>
        
        {image && (
          <div className="flex-1 relative z-10 w-full animate-fade-in-up">
            {image}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSection;
