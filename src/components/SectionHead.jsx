import React from 'react';

const SectionHead = ({ title, tag, sub }) => (
  <div className="flex items-end justify-between gap-4 border-b border-white/15 pb-4 mb-6">
    <div>
      <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">{title}</h2>
      {sub && <p className="text-sm text-white/60 mt-1">{sub}</p>}
    </div>
    {tag && <span className="text-sm text-[#fc530a] whitespace-nowrap">{tag}</span>}
  </div>
);

export default SectionHead;