import { FileCode } from 'lucide-react';

interface FileTypeIconProps {
  name: string;
  size?: number;
  className?: string;
}

function PythonIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className="file-type-icon python-icon"
      aria-hidden="true"
    >
      <path
        fill="#3776AB"
        d="M11.9 2c-2.6 0-2.4 1.1-2.4 1.1l.01 1.2h2.5v.8H7.2S3 4.5 3 8.5c0 3.6 3 3.5 3 3.5h1.9v-1.2s-.1-2.1 2.1-2.1h3.5s1.9.1 1.9-1.8V4.1S15.6 2 11.9 2zM10.5 3c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22c2.6 0 2.4-1.1 2.4-1.1l-.01-1.2h-2.5v-.8h4.8s4.2.6 4.2-3.4c0-3.6-3-3.5-3-3.5h-1.9v1.2s.1 2.1-2.1 2.1H10.4S8.5 15 8.5 16.9v2.8S8.4 22 12.1 22zm1.4-1c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z"
      />
    </svg>
  );
}

function CsvIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className="file-type-icon csv-icon"
      aria-hidden="true"
    >
      <rect x="1.7" y="2" width="12.6" height="12" rx="1.6" fill="#2E9E4F" />
      <path d="M1.7 6.1h12.6M1.7 9.9h12.6M5.7 2v12" stroke="#12351f" strokeWidth="1" />
    </svg>
  );
}

function HtmlIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className="file-type-icon html-icon"
      aria-hidden="true"
    >
      <path
        d="M5.7 4.2 2 8l3.7 3.8M10.3 4.2 14 8l-3.7 3.8M9.1 3.2 7 12.8"
        fill="none"
        stroke="#E44D26"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MarkdownIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className="file-type-icon markdown-icon"
      aria-hidden="true"
    >
      <circle cx="8" cy="6.8" r="3.5" fill="#38BDF8" />
      <path d="M8 10.6v3.2M6.3 12.2 8 13.9l1.7-1.7" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TextIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className="file-type-icon text-icon"
      aria-hidden="true"
    >
      <rect x="3" y="1.8" width="10" height="12.4" rx="1.7" fill="#4B8BBF" />
      <path d="M5.4 4.7h5.2M5.4 7.3h5.2M5.4 9.9h3.4" stroke="#E6F3FF" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export default function FileTypeIcon({ name, size = 15, className }: FileTypeIconProps) {
  const dot = name.lastIndexOf('.');
  const extension = dot >= 0 ? name.slice(dot + 1).toLowerCase() : '';
  const classes = className ? `${className} file-type-icon` : 'file-type-icon';

  if (extension === 'py') return <PythonIcon size={size} />;
  if (extension === 'csv') return <CsvIcon size={size} />;
  if (extension === 'html' || extension === 'htm' || extension === 'css' || extension === 'js') {
    return <HtmlIcon size={size} />;
  }
  if (extension === 'md' || extension === 'markdown') return <MarkdownIcon size={size} />;
  if (extension === 'txt') return <TextIcon size={size} />;

  return <FileCode size={size} className={`${classes} generic-file-icon`} aria-hidden="true" />;
}
