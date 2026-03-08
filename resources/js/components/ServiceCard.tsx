import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string | React.ReactNode;
  theme?: 'blue' | 'purple' | 'green';
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, theme = 'blue' }) => {
  const iconColors = {
    blue: "text-blue-500 bg-blue-50 group-hover:bg-blue-600 group-hover:text-white",
    purple: "text-purple-500 bg-purple-50 group-hover:bg-purple-600 group-hover:text-white",
    green: "text-emerald-500 bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white",
  };

  const selectedColor = iconColors[theme] || iconColors.blue;

  return (
    <div className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-2xl transition-colors duration-300 ${selectedColor}`}>
        {icon || "✨"}
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-gray-800 transition-colors">{title}</h3>
      <p className="text-gray-500 leading-relaxed font-medium">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;
