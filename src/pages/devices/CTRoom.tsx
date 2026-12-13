import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Hotspot } from '../../components/ct/Hotspot';
import { PartDetail } from '../../components/ct/PartDetail';
import { MOCK_CT_DEVICE, CTPart } from '../../lib/mockDb';
import { ROUTES } from '../../lib/constants';

export default function CTRoom() {
  const navigate = useNavigate();
  const [selectedPart, setSelectedPart] = useState<CTPart | null>(null);

  return (
    <div className="max-w-6xl mx-auto w-full mt-4 sm:mt-8 space-y-6">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text">{MOCK_CT_DEVICE.name}</h1>
          <p className="text-dim text-sm">{MOCK_CT_DEVICE.model}</p>
        </div>
        <div className="flex gap-2 self-start sm:self-auto">
          <Button kind="primary" size="sm" onClick={() => navigate('/devices/ct/alignment')}>
            دخول غرفة المعايرة
          </Button>
          <Button kind="secondary" size="sm" onClick={() => navigate(ROUTES.HOME)}>
            العودة للأجهزة
          </Button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Interactive Image Area */}
        <Card className="lg:col-span-2 relative aspect-video bg-bg shadow-in rounded-soft overflow-hidden p-0 border-0">
          
          {/* SVG Mockup for CT Scanner */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-dim/20" preserveAspectRatio="none">
            {/* Gantry (Ring) */}
            <circle cx="40" cy="50" r="25" fill="currentColor" stroke="#a0aec0" strokeWidth="2" />
            <circle cx="40" cy="50" r="15" fill="#e2e8f0" />
            {/* Patient Table */}
            <rect x="35" y="70" width="50" height="8" rx="4" fill="currentColor" stroke="#a0aec0" strokeWidth="2" />
            {/* Base */}
            <rect x="20" y="85" width="60" height="10" rx="2" fill="currentColor" />
          </svg>

          {/* Hotspots Layer */}
          <div className="absolute inset-0">
            {MOCK_CT_DEVICE.parts.map((part) => (
              <Hotspot
                key={part.id}
                x={part.x}
                y={part.y}
                label={part.name}
                isActive={selectedPart?.id === part.id}
                onClick={() => setSelectedPart(part)}
              />
            ))}
          </div>

          {/* Hint Overlay */}
          <div className="absolute bottom-4 left-4 bg-text/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full pointer-events-none">
            اضغط على النقاط للتفاعل
          </div>
        </Card>

        {/* Details Panel */}
        <div className="lg:col-span-1 h-full min-h-[300px]">
          <PartDetail part={selectedPart} />
        </div>

      </div>
    </div>
  );
}
