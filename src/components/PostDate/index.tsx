import { formatDatetime, formatRelativeDate } from '@/helpers/format-datetime';

export const PostDate = ({ dataTime }: { dataTime: string }) => {
  return (
    <time
      className='text-slate-600 text-sm'
      dateTime={formatDatetime(dataTime)}
      title={formatRelativeDate(dataTime)}
    >
      {formatDatetime(dataTime)}
    </time>
  );
};
