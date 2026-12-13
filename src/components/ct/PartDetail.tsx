import { Card } from '../ui/Card';
import { CTPart } from '../../lib/mockDb';

interface PartDetailProps {
  part: CTPart | null;
}

export function PartDetail({ part }: PartDetailProps) {
  // حالة عدم اختيار أي جزء
  if (!part) {
    return (
      <Card className="h-full flex flex-col justify-center items-center text-center p-8 space-y-4 shadow-in">
        <div className="text-5xl text-dim">👆</div>
        <p className="text-dim font-bold leading-relaxed">
          اضغط على أي نقطة في الصورة <br /> لعرض تفاصيل الجزء.
        </p>
      </Card>
    );
  }

  // حالة عرض تفاصيل الجزء المختار
  return (
    <Card className="h-full space-y-4">
      <div>
        <h3 className="text-xl font-bold text-accent mb-2">{part.name}</h3>
        <div className="h-1 w-12 bg-accent rounded-full mb-4 shadow-sm"></div>
      </div>
      <p className="text-text leading-relaxed">
        {part.description}
      </p>
    </Card>
  );
}
