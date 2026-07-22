import { PackageOpen } from 'lucide-react';

export default function EmptyState({
  icon: Icon = PackageOpen,
  title = 'Nothing here yet',
  description = '',
  action,
  className = ''
}) {
  return (
    <div className={`flex flex-col items-center justify-center py-16 px-4 ${className}`}>
      <div className="w-20 h-20 rounded-full bg-vintage-beige/20 flex items-center justify-center mb-6">
        <Icon size={40} className="text-bronze" />
      </div>
      <h3 className="text-xl font-heading text-dark-brown mb-2">{title}</h3>
      {description && (
        <p className="text-bronze text-center max-w-md mb-6 font-body">{description}</p>
      )}
      {action && action}
    </div>
  );
}
