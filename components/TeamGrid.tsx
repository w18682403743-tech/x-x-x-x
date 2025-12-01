import React from 'react';
import { Designer } from '../types';
import DesignerCard from './DesignerCard';

interface TeamGridProps {
  designers: Designer[];
}

const TeamGrid: React.FC<TeamGridProps> = ({ designers }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 md:gap-6">
      {designers.map((designer) => (
        <DesignerCard key={designer.id} designer={designer} />
      ))}
    </div>
  );
};

export default TeamGrid;
