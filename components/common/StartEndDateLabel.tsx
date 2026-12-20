import contentStyles from '../mdContent/mdContent.module.scss';

interface StartEndDateLabelProps {
  startDate: string;
  endDate?: string;
  centered?: boolean;
}

export default function StartEndDateLabel({ startDate, endDate, centered = false }: StartEndDateLabelProps) {
  return (
    <div className={`${contentStyles.startEndDateLabel} ${centered ? 'justify-center' : ''}`}>
      <time>{startDate}</time>
      <span>-</span>
      <time>{endDate || 'Present'}</time>
    </div>
  );
}
