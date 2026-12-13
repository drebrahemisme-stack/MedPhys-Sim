import { Card } from '../ui/Card';
import type { CTPart } from '../../lib/mockDb';

export interface PartDetailProps {
  /** الجزء المختار حالياً (null = لا يوجد اختيار) */
  part: CTPart | null;
  /** دالة اختيارية لإغلاق اللوحة (تظهر زر × لو تم تمريرها) */
  onClose?: () => void;
}

export default function PartDetail({ part, onClose }: PartDetailProps) {
  // ─── حالة عدم الاختيار ───────────────────────────────
  if (!part) {
    return (
      <Card padding="md">
        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-bg shadow-in">
            <span className="text-2xl" aria-hidden="true">👆</span>
          </div>
          <p className="text-sm text-dim">
            اختر جزءاً من الجهاز لعرض تفاصيله
          </p>
        </div>
      </Card>
    );
  }

  // ─── حالة وجود جزء مختار ─────────────────────────────
  return (
    <Card padding="md">
      <div className="flex flex-col gap-4">
        {/* رأس اللوحة */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-text">{part.name}</h3>
            <p className="mt-0.5 text-xs text-dim">{part.shortName}</p>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق التفاصيل"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-bg text-dim shadow-out transition-colors hover:text-text"
            >
              ✕
            </button>
          )}
        </div>

        {/* الوصف */}
        <p className="text-sm leading-relaxed text-text">
          {part.description}
        </p>

        {/* الوظيفة */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold text-accent">الوظيفة</span>
          <p className="text-sm leading-relaxed text-text">{part.function}</p>
        </div>

        {/* ملاحظات السلامة */}
        {part.safetyNotes.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold text-accent">
              ملاحظات السلامة
            </span>
            <ul className="flex flex-col gap-1.5">
              {part.safetyNotes.map((note, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 rounded-soft bg-bg p-2 shadow-in"
                >
                  <span className="text-sm text-accent" aria-hidden="true">
                    ⚠
                  </span>
                  <span className="text-xs leading-relaxed text-text">
                    {note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Card>
  );
}
