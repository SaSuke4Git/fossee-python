import React from 'react';
import { Calendar, User, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const statusConfig = {
  Approved: {
    color: 'text-green-700 bg-green-50 border-green-200',
    icon: CheckCircle,
  },
  Pending: {
    color: 'text-amber-700 bg-amber-50 border-amber-200',
    icon: AlertCircle,
  },
  Postponed: {
    color: 'text-red-700 bg-red-50 border-red-200',
    icon: XCircle,
  }
};

const WorkshopCard = ({ workshop }) => {
  const StatusIcon = statusConfig[workshop.status]?.icon || AlertCircle;
  const statusClasses = statusConfig[workshop.status]?.color || 'text-gray-700 bg-gray-50 border-gray-200';

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-200 transition-all overflow-hidden flex flex-col h-full group">
      {/* Accent Header */}
      <div className="h-2 bg-brand-600 w-full group-hover:bg-brand-500 transition-colors"></div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-bold text-xl text-brand-900 leading-tight">
            {workshop.title}
          </h3>
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${statusClasses}`}>
            <StatusIcon size={14} />
            {workshop.status}
          </div>
        </div>

        <div className="space-y-3 flex-grow my-4">
          <div className="flex items-center text-sm text-gray-600">
            <User size={16} className="mr-2 text-gray-400" />
            <span className="font-medium text-gray-900 mr-1">Coordinator:</span> 
            {workshop.coordinator}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Calendar size={16} className="mr-2 text-gray-400" />
            <span className="font-medium text-gray-900 mr-1">Date:</span> 
            {workshop.date}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock size={16} className="mr-2 text-gray-400" />
            <span className="font-medium text-gray-900 mr-1">Time:</span> 
            {workshop.time}
          </div>
        </div>

        {/* Card Footer action area */}
        <div className="pt-4 border-t border-gray-100 mt-auto">
          <button className="w-full text-center text-brand-600 hover:text-brand-700 font-semibold text-sm transition-colors min-h-[44px] flex items-center justify-center">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkshopCard;
