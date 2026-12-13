import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../contexts/ToastContext';
import { cn } from '../../lib/cn';

export default function AlignmentRoom() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  // حالة الإحداثيات
  const [x, setX] = useState(4);
  const [y, setY] = useState(-3);
  const [coordinatesZeroed, setCoordinatesZeroed] = useState(false);

  // حساب النتيجة (الحد الأقصى 100 عند 0,0)
  const score = Math.max(0, 100 - (Math.abs(x) + Math.abs(y)) * 5);

  // دالة تحريك الإحداثيات
  const handleMove = (dx: number, dy: number) => {
    setX((prev) => Math.max(-10, Math.min(10, prev + dx)));
    setY((prev) => Math.max(-10, Math.min(10, prev + dy)));
    setCoordinatesZeroed(false); // أي حركة تلغي التصفير
  };

  // دالة التصفير
  const handleZero = () => {
    setX(0);
    setY(0);
    setCoordinatesZeroed(true);
    showToast('تم تصفير الإحداثيات بنجاح', 'success');
  };

  // دالة المسح
  const handleScan = () => {
    showToast('بدء المسح (محاكاة)...', 'info');
  };

  return (
    <div className="max-w-4xl mx-auto w-full mt-4 sm:mt-8 space-y-6 pb-12">
      {/* Header & Back */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">غرفة المعايرة</h1>
          <p className="text-dim text-sm">Alignment Room</p>
        </div>
        <Button kind="secondary" size="sm" onClick={() => navigate('/devices/ct')}>
          العودة للجهاز
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Visual Canvas Area */}
        <Card className="relative aspect-square flex items-center justify-center bg-bg shadow-in overflow-hidden">
          {/* خطوط الشبكة */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-full h-[1px] bg-text absolute" />
            <div className="h-full w-[1px] bg-text absolute" />
          </div>
          
          {/* الفانتوم المتحرك */}
          <div 
            className="w-24 h-24 rounded-full bg-surface-elevated shadow-out border-2 border-accent/50 flex items-center justify-center transition-transform duration-300 ease-out"
            style={{ transform: `translate(${x * 10}px, ${y * 10}px)` }}
          >
            <div className="w-8 h-8 rounded-full bg-accent/20" />
          </div>
        </Card>

        {/* Controls Area */}
        <div className="space-y-4">
          <Card title="لوحة التحكم" className="space-y-6">
            
            {/* Score Display */}
            <div className="text-center p-4 bg-bg shadow-in rounded-soft">
              <p className="text-sm text-dim font-bold mb-1">درجة المعايرة (Score)</p>
              <p className={cn(
                "text-4xl font-bold transition-colors",
                score >= 90 ? "text-safe" : score >= 60 ? "text-mild" : "text-high"
              )}>
                {score}
              </p>
            </div>

            {/* X & Y Controls */}
            <div className="grid grid-cols-2 gap-4">
              {/* X Axis */}
              <div className="p-4 bg-bg shadow-out rounded-soft flex flex-col items-center gap-2">
                <span className="font-bold text-dim">X: {x}</span>
                <div className="flex gap-2">
                  <Button size="sm" kind="secondary" onClick={() => handleMove(-1, 0)}>-</Button>
                  <Button size="sm" kind="secondary" onClick={() => handleMove(1, 0)}>+</Button>
                </div>
              </div>
              
              {/* Y Axis */}
              <div className="p-4 bg-bg shadow-out rounded-soft flex flex-col items-center gap-2">
                <span className="font-bold text-dim">Y: {y}</span>
                <div className="flex gap-2">
                  <Button size="sm" kind="secondary" onClick={() => handleMove(0, -1)}>-</Button>
                  <Button size="sm" kind="secondary" onClick={() => handleMove(0, 1)}>+</Button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 pt-4 border-t border-bg/50">
              <Button 
                size="lg" 
                kind="primary" 
                disabled={score < 90 || coordinatesZeroed} 
                onClick={handleZero}
              >
                ZERO ALL
              </Button>
              
              <Button 
                size="lg" 
                kind={coordinatesZeroed ? "primary" : "danger"} 
                disabled={!coordinatesZeroed} 
                onClick={handleScan}
              >
                {coordinatesZeroed ? "بدء المسح (SCAN)" : "لا يمكن المسح قبل التصفير"}
              </Button>
            </div>

          </Card>
        </div>
      </div>
    </div>
  );
}
