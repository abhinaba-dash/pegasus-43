import Image from 'next/image';
import content from '@/content.json';

/** The photo's space comes from the screen width alone, so it is held before the file arrives. */
export default function Photo() {
  const { src, alt, placeholder } = content.photo;
  return (
    <figure className="relative h-[75vw] max-h-[440px] overflow-hidden bg-volt min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-[calc(100vh-5rem)] min-[900px]:max-h-none">
      <div className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          preload
          sizes="(min-width: 900px) 55vw, 100vw"
          className={placeholder ? 'object-contain px-[4%] py-[5%]' : 'object-cover'}
        />
      </div>
      {placeholder && <figcaption className="absolute bottom-2.5 left-5 text-[0.8125rem]">Placeholder drawing</figcaption>}
    </figure>
  );
}
