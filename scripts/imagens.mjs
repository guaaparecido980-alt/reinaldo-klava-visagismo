/**
 * Gera as imagens otimizadas do site a partir dos originais (fora do repositório).
 *
 *   node scripts/imagens.mjs                 # usa ORIGEM padrão (pasta Downloads)
 *   ORIGEM="C:/fotos" node scripts/imagens.mjs
 *
 * Para cada foto: recorte no enquadramento do rosto (proporção definida abaixo),
 * correção de orientação (EXIF), remoção de metadados (localização do celular etc.)
 * e saída em AVIF + WebP em várias larguras. Os arquivos saem em public/img/.
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ORIGEM = process.env.ORIGEM ?? "C:/Users/User/Downloads";
const CLUBE = process.env.CLUBE ?? "C:/Users/User/Projetos/barbearia-clube";
const SAIDA = path.resolve("public/img");

/**
 * foco: centro vertical do recorte, de 0 (topo) a 1 (base), sobre a altura da foto.
 * x: centro horizontal (padrão 0.5).
 */
const fotos = [
  // Retrato do Reinaldo — foto oficial da equipe da Barbearia Clube
  { id: "reinaldo", src: `${CLUBE}/reinaldo.jpg`, prop: [2, 3], foco: 0.5, larguras: [480, 720, 900] },
  { id: "reinaldo-rosto", src: `${CLUBE}/reinaldo.jpg`, prop: [1, 1], foco: 0.27, x: 0.49, escala: 0.62, larguras: [400, 640] },

  // Portfólio em três ângulos (frente, perfil, nuca)
  { id: "p1-frente", src: `${ORIGEM}/IMG_20260213_102403.jpg.jpeg`, prop: [4, 5], foco: 0.36, larguras: [480, 800, 1200] },
  { id: "p1-perfil", src: `${ORIGEM}/IMG_20260213_102251.jpg.jpeg`, prop: [4, 5], foco: 0.36, larguras: [480, 800, 1200] },
  { id: "p1-nuca", src: `${ORIGEM}/IMG_20260213_102307.jpg.jpeg`, prop: [4, 5], foco: 0.4, larguras: [480, 800, 1200] },

  { id: "p2-frente", src: `${ORIGEM}/1000278229.jpg.jpeg`, prop: [4, 5], foco: 0.44, escala: 0.9, larguras: [480, 800, 1200] },
  { id: "p2-perfil", src: `${ORIGEM}/1000278226.jpg.jpeg`, prop: [4, 5], foco: 0.44, escala: 0.9, larguras: [480, 800, 1200] },
  { id: "p2-nuca", src: `${ORIGEM}/1000278223.jpg.jpeg`, prop: [4, 5], foco: 0.44, escala: 0.9, larguras: [480, 800, 1200] },

  { id: "p3-frente", src: `${ORIGEM}/1000201801.jpg.jpeg`, prop: [4, 5], foco: 0.44, escala: 0.82, larguras: [480, 800, 1200] },
  { id: "p3-perfil", src: `${ORIGEM}/1000201805.jpg.jpeg`, prop: [4, 5], foco: 0.44, escala: 0.82, larguras: [480, 800, 1200] },
  { id: "p3-nuca", src: `${ORIGEM}/1000201808.jpg.jpeg`, prop: [4, 5], foco: 0.44, escala: 0.82, larguras: [480, 800, 1200] },

  { id: "p4-frente", src: `${ORIGEM}/IMG_20251218_113116.jpg.jpeg`, prop: [4, 5], foco: 0.42, escala: 0.8, larguras: [480, 800, 1200] },
  { id: "p4-perfil", src: `${ORIGEM}/IMG_20251218_113109.jpg.jpeg`, prop: [4, 5], foco: 0.42, escala: 0.8, larguras: [480, 800, 1200] },
  { id: "p4-nuca", src: `${ORIGEM}/IMG_20251218_113059.jpg.jpeg`, prop: [4, 5], foco: 0.42, escala: 0.8, larguras: [480, 800, 1200] },
];

async function recortar(f) {
  const base = sharp(f.src).rotate();
  const { width: W, height: H } = await base.metadata().then(async (m) => {
    // metadata() ignora a rotação: calcula as dimensões já orientadas
    const r = m.orientation && m.orientation >= 5;
    return { width: r ? m.height : m.width, height: r ? m.width : m.height };
  });
  const [pw, ph] = f.prop;
  let w = W, h = Math.round((W * ph) / pw);
  if (h > H) { h = H; w = Math.round((H * pw) / ph); }
  if (f.escala) { w = Math.round(w * f.escala); h = Math.round(h * f.escala); }
  const cx = (f.x ?? 0.5) * W, cy = f.foco * H;
  const left = Math.max(0, Math.min(W - w, Math.round(cx - w / 2)));
  const top = Math.max(0, Math.min(H - h, Math.round(cy - h / 2)));
  return { buf: await sharp(f.src).rotate().extract({ left, top, width: w, height: h }).toBuffer(), w, h };
}

const manifesto = {};
await mkdir(SAIDA, { recursive: true });
for (const f of fotos) {
  const { buf, w, h } = await recortar(f);
  const saidas = [];
  for (const L of f.larguras) {
    const larg = Math.min(L, w);
    const alt = Math.round((larg * h) / w);
    const img = sharp(buf).resize(larg, alt);
    await img.clone().avif({ quality: 52, effort: 6 }).toFile(`${SAIDA}/${f.id}-${larg}.avif`);
    await img.clone().webp({ quality: 74 }).toFile(`${SAIDA}/${f.id}-${larg}.webp`);
    saidas.push(larg);
  }
  manifesto[f.id] = { larguras: saidas, proporcao: f.prop };
  console.log("ok", f.id, saidas.join(","));
}

// Imagem de compartilhamento (WhatsApp, redes): 1200x630
{
  const { buf } = await recortar({ src: `${CLUBE}/reinaldo.jpg`, prop: [3, 4], foco: 0.42 });
  const foto = await sharp(buf).resize(472, 630).toBuffer();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#0F1626"/>
    <g stroke="#2D46D6" stroke-width="2" fill="none" opacity=".9">
      <line x1="964" y1="40" x2="964" y2="590"/>
      <line x1="728" y1="210" x2="1200" y2="210"/><line x1="728" y1="330" x2="1200" y2="330"/><line x1="728" y1="450" x2="1200" y2="450"/>
    </g>
    <text x="64" y="250" font-family="Bodoni Moda, Didot, Georgia, serif" font-size="92" fill="#E4E6E3">Reinaldo</text>
    <text x="64" y="350" font-family="Bodoni Moda, Didot, Georgia, serif" font-size="92" fill="#E4E6E3">Klava</text>
    <text x="68" y="430" font-family="Arial, sans-serif" font-size="30" fill="#AEB7C9">Visagismo masculino em Curitiba</text>
    <text x="68" y="560" font-family="Arial, sans-serif" font-size="22" fill="#7F8AA3">Atende na Barbearia Clube, no Mercês</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: foto, left: 728, top: 0 }, { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="472" height="630"><g stroke="#2D46D6" stroke-width="2" fill="none"><line x1="236" y1="40" x2="236" y2="590"/><line x1="0" y1="210" x2="472" y2="210"/><line x1="0" y1="330" x2="472" y2="330"/><line x1="0" y1="450" x2="472" y2="450"/></g></svg>`), left: 728, top: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.resolve("public/og-image.jpg"));
  console.log("ok og-image");
}

// Ícones a partir do monograma
{
  const mono = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 64 64"><rect width="64" height="64" rx="${s > 64 ? 14 : 12}" fill="#0F1626"/><text x="32" y="44" text-anchor="middle" font-family="Bodoni Moda, Didot, Georgia, serif" font-size="34" fill="#E4E6E3">RK</text><line x1="32" y1="8" x2="32" y2="56" stroke="#2D46D6" stroke-width="1.5"/></svg>`;
  await sharp(Buffer.from(mono(180))).resize(180, 180).png().toFile(path.resolve("src/app/apple-icon.png"));
  await sharp(Buffer.from(mono(512))).resize(512, 512).png().toFile(path.resolve("public/icon-512.png"));
  await sharp(Buffer.from(mono(192))).resize(192, 192).png().toFile(path.resolve("public/icon-192.png"));
  await writeFile(path.resolve("src/app/icon.svg"), mono(64));
  console.log("ok ícones");
}

await writeFile(path.resolve("src/content/imagens.json"), JSON.stringify(manifesto, null, 2));
