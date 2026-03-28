import Image from "next/image";
import Link from "next/link";

type CardProps = {
  title: string;
  description: string;
  image?: string;
  href?: string;
  cta?: string;
  className?: string;
};

export function Card({
  title,
  description,
  image,
  href,
  cta,
  className = "",
}: CardProps) {
  const content = (
    <div
      className={`group flex flex-col bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${className}`}
    >
      {image && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-xl font-heading text-brand-dark mb-2">{title}</h3>
        <p className="text-brand-dark/70 font-body text-sm leading-relaxed flex-1">
          {description}
        </p>
        {cta && (
          <span className="mt-4 inline-block text-sm font-ui font-semibold text-brand-red group-hover:underline">
            {cta} &rarr;
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }
  return content;
}
