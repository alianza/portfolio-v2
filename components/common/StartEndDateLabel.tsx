interface StartEndDateLabelProps {
  startDate: string;
  endDate?: string;
  centered?: boolean;
}

export default function StartEndDateLabel({ startDate, endDate, centered = false }: StartEndDateLabelProps) {
  return (
    <div className={`flex flex-wrap items-center gap-1 ${centered ? 'justify-center' : ''}`}>
      <time className="whitespace-nowrap">{startDate}</time>
      <span aria-hidden="true">–</span>
      <time className="whitespace-nowrap">{endDate || 'Present'}</time>
    </div>
  );
}
