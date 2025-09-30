import React from 'react';

export const ExplanationSkeleton: React.FC = () => {
  return (
    <div className="p-6 md:p-8 animate-pulse">
      {/* Skeleton for the title */}
      <div className="h-7 bg-slate-700 rounded w-3/4 mb-6"></div>

      {/* Skeleton for the first paragraph */}
      <div className="space-y-3 mb-8">
        <div className="grid grid-cols-3 gap-4">
          <div className="h-3 bg-slate-700 rounded col-span-2"></div>
          <div className="h-3 bg-slate-700 rounded col-span-1"></div>
        </div>
        <div className="h-3 bg-slate-700 rounded"></div>
        <div className="grid grid-cols-3 gap-4">
          <div className="h-3 bg-slate-700 rounded col-span-1"></div>
          <div className="h-3 bg-slate-700 rounded col-span-2"></div>
        </div>
      </div>

      {/* Skeleton for a subheading */}
      <div className="h-6 bg-slate-700 rounded w-1/2 my-8"></div>
      
      {/* Skeleton for a list or another paragraph */}
       <div className="space-y-3">
        <div className="h-3 bg-slate-700 rounded"></div>
         <div className="grid grid-cols-3 gap-4">
          <div className="h-3 bg-slate-700 rounded col-span-1"></div>
          <div className="h-3 bg-slate-700 rounded col-span-2"></div>
        </div>
         <div className="grid grid-cols-3 gap-4">
          <div className="h-3 bg-slate-700 rounded col-span-2"></div>
          <div className="h-3 bg-slate-700 rounded col-span-1"></div>
        </div>
        <div className="h-3 bg-slate-700 rounded w-5/6"></div>
      </div>

    </div>
  );
};