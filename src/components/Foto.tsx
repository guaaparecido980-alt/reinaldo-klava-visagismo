import imagens from "@/content/imagens.json";

type Props = {
  id: keyof typeof imagens;
  alt: string;
  /** Atributo sizes do <img> (como a foto ocupa a tela). */
  sizes: string;
  className?: string;
  prioridade?: boolean;
};

/** Foto responsiva: AVIF com WebP de reserva, gerados por scripts/imagens.mjs. */
export function Foto({ id, alt, sizes, className, prioridade }: Props) {
  const info = imagens[id];
  const [pw, ph] = info.proporcao;
  const maior = info.larguras[info.larguras.length - 1];
  const srcset = (ext: string) => info.larguras.map((l) => `/img/${id}-${l}.${ext} ${l}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={srcset("avif")} sizes={sizes} />
      <img
        src={`/img/${id}-${maior}.webp`}
        srcSet={srcset("webp")}
        sizes={sizes}
        alt={alt}
        width={maior}
        height={Math.round((maior * ph) / pw)}
        className={className}
        loading={prioridade ? "eager" : "lazy"}
        fetchPriority={prioridade ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
