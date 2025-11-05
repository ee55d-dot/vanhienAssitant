
import React from 'react';
import { AccordionItem } from './AccordionItem';
import { aiFeatures } from '../constants';
import { BrainCircuitIcon } from './icons/Icons';

export const AiAssistant: React.FC = () => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        <BrainCircuitIcon />
        <h2 className="text-xl md:text-2xl font-bold text-[#003366] ml-3">
          Trợ lý AI
        </h2>
      </div>
      <div className="space-y-4">
        {aiFeatures.map((feature, index) => (
          <AccordionItem key={index} title={feature.title} icon={feature.icon}>
            <ul className="space-y-4 mt-4">
              {feature.subFeatures.map((sub, subIndex) => (
                <li key={subIndex} className="flex flex-col sm:flex-row sm:items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-[#003366] rounded-full flex items-center justify-center font-bold text-sm mr-4 mb-2 sm:mb-0">
                    {subIndex + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{sub.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{sub.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            {feature.actions && (
               <div className="mt-6 flex flex-wrap gap-3">
                {feature.actions.map((action, actionIndex) => (
                    <button key={actionIndex} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                        {action.label}
                    </button>
                ))}
               </div>
            )}
          </AccordionItem>
        ))}
      </div>
    </div>
  );
};
