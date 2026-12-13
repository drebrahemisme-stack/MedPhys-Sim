import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import Hotspot from '../../components/ct/Hotspot';
import PartDetail from '../../components/ct/PartDetail';
import { MOCK_CT_DEVICE } from '../../lib/mockDb';

export default function CTRoom() {
  const navigate = useNavigate();
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);

  const selectedPart = selectedPartId
    ? MOCK_CT_DEVICE.parts.find((p) => p.id === selectedPartId) ?? null
    : null;

  return (
    <div className="mx-auto max-w-5xl space-y-4 mt-4">
      {/* ═══ Header ═══ */}
      <Card padding="md">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-text truncate">
              {MOCK_CT_DEVICE.name}
            </h1>
            <p className="text-xs text-dim mt-0.5">
              {MOCK_CT_DEVICE.manufacturer} · {MOCK_CT_DEVICE.model}
            </p>
          </div>
          <Button kind="ghost" size="sm" onClick={() => navigate('/')}>
            ← رجوع
          </Button>
        </div>
        <p className="text-sm text-dim mt-3 leading-relaxed">
          {MOCK_CT_DEVICE.description}
        </p>
      </Card>

      {/* ═══ Main grid ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* الجهاز */}
        <div className="lg:col-span-3">
          <Card padding="md">
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-soft bg-bg shadow-in overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid meet"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                {/* Gantry — outer ring */}
                <circle
                  cx="50"
                  cy="40"
                  r="28"
                  className="fill-bg stroke-dim"
                  strokeWidth="1.5"
                />
                {/* Inner bore */}
                <circle
                  cx="50"
                  cy="40"
                  r="16"
                  className="fill-bg stroke-dim"
                  strokeWidth="1"
                />
                {/* Patient table */}
                <rect
                  x="5"
                  y="76"
                  width="50"
                  height="6"
                  rx="3"
                  className="fill-bg stroke-dim"
                  strokeWidth="1.5"
                />
                {/* X-ray tube */}
                <circle cx="64" cy="36" r="3.5" className="fill-accent" />
                {/* Detector arc */}
                <path
                  d="M 36 34 A 16 16 0 0 1 36 50"
                  className="fill-none stroke-accent"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Generator */}
                <rect
                  x="82"
                  y="22"
                  width="14"
                  height="10"
                  rx="2"
                  className="fill-bg stroke-dim"
                  strokeWidth="1.5"
                />
                {/* Console */}
                <rect
                  x="82"
                  y="66"
                  width="14"
                  height="10"
                  rx="2"
                  className="fill-bg stroke-dim"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Hotspots */}
              {MOCK_CT_DEVICE.parts.map((part) => (
                <Hotspot
                  key={part.id}
                  x={part.x}
                  y={part.y}
                  label={part.shortName}
                  active={selectedPartId === part.id}
                  onClick={() =>
                    setSelectedPartId(
                      selectedPartId === part.id ? null : part.id
                    )
                  }
                />
              ))}
            </div>
            <p className="text-xs text-dim mt-3 text-center">
              اضغط على أي نقطة لعرض تفاصيل الجزء
            </p>
          </Card>
        </div>

        {/* تفاصيل الجزء */}
        <div className="lg:col-span-2">
          <PartDetail
            part={selectedPart}
            onClose={() => setSelectedPartId(null)}
          />
        </div>
      </div>
    </div>
  );
}
