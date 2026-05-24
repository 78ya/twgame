import { cn } from '@/lib/utils/cn';

interface StatsCardProps {
  label: string;
  value: string | number;
  color: 'green' | 'blue' | 'purple' | 'orange';
}

const colorClasses = {
  green: 'text-green-600 dark:text-green-400',
  blue: 'text-blue-600 dark:text-blue-400',
  purple: 'text-purple-600 dark:text-purple-400',
  orange: 'text-orange-600 dark:text-orange-400',
};

export function StatsCard({ label, value, color }: StatsCardProps) {
  return (
    <div className="text-center">
      <div className={cn("text-2xl font-bold", colorClasses[color])}>
        {value}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  );
}
