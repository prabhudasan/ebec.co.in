interface BrandMarkProps {
  className?: string;
}

const EBEC_LOGO_SRC = '/assets/aistudio/Single_logo_jpg_feb74123.jpg';

export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-white p-[2px] overflow-hidden shrink-0 ring-1 ring-black/5 ${className}`}
    >
      <img
        src={EBEC_LOGO_SRC}
        alt="Efficient Boiler & Energy Consultants logo"
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain rounded-full select-none"
      />
    </span>
  );
}
