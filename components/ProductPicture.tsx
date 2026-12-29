type Props = {
  src: string;
  src800: string;
  alt: string;
  priority?: boolean;
};

export function ProductPicture({ src, src800, alt, priority }: Props) {
  return (
    <picture>
      <source media="(max-width: 720px)" srcSet={src800} type="image/webp" />
      <img
        src={src}
        alt={alt}
        width={1600}
        height={1200}
        decoding={priority ? "sync" : "async"}
        loading="eager"
      />
    </picture>
  );
}
