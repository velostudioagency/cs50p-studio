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
      viewBox="0 0 256 255"
      className="file-type-icon python-icon"
      aria-hidden="true"
    >
      <path
        fill="#3776AB"
        d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.072 61.33.072 126.004c0 64.67 36.076 62.378 36.076 62.378h21.53v-30.01s-1.16-36.076 35.44-36.076h61.07s34.288.555 34.288-33.16V33.39S194.61.072 126.916.072zM93.072 18.596c6.203 0 11.22 5.02 11.22 11.22 0 6.2-5.017 11.218-11.22 11.218-6.202 0-11.22-5.018-11.22-11.218 0-6.2 5.018-11.22 11.22-11.22z"
      />
      <path
        fill="#FFD343"
        d="M128.05 254.928c64.827 0 60.78-28.115 60.78-28.115l-.072-29.124h-61.867v-8.75h86.44s41.566 4.61 41.566-60.068c0-64.678-36.08-62.38-36.08-62.38h-21.53v30.01s1.16 36.08-35.44 36.08h-61.07s-34.286-.555-34.286 33.163v55.93s-5.21 33.257 62.48 33.257zm33.844-18.52c-6.202 0-11.22-5.02-11.22-11.22 0-6.2 5.018-11.218 11.22-11.218 6.203 0 11.22 5.018 11.22 11.218 0 6.2-5.017 11.22-11.22 11.22z"
      />
    </svg>
  );
}

export function PdfIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className="file-type-icon pdf-icon"
      aria-hidden="true"
    >
      <path d="M3.4 1.5h6.3l3.4 3.5v9.5a1 1 0 0 1-1 1H3.4a1 1 0 0 1-1-1V2.5a1 1 0 0 1 1-1Z" fill="#D93025" />
      <path d="M9.7 1.5v3.5h3.4" fill="#F8B4B0" />
      <rect x="2.5" y="8.3" width="9.3" height="4.1" rx="0.8" fill="#fff" />
      <text x="7.15" y="11.45" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="3.05" fontWeight="700" fill="#D93025">
        PDF
      </text>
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
