import { getImage } from "astro:assets";

import { imagens } from "../../data/imagens";
import type { ImagePreloadData } from "../../types/componentes";

const heroDesktopWidths = [768, 1024, imagens.hero.width] as const;
const heroMobileWidths = [320, 480, 640, 768] as const;

type GeneratedImage = Awaited<ReturnType<typeof getImage>>;

type HeroImageVariant = {
  width: number;
  image: GeneratedImage;
};

type HeroImageSources = {
  desktopSrcSet: string;
  mobileSrcSet: string;
  mobileFallback: GeneratedImage;
  width: number;
  height: number;
  preloadImages: ImagePreloadData[];
};

let heroImageSourcesPromise: Promise<HeroImageSources> | undefined;

async function createImageVariants(
  widths: readonly number[]
): Promise<HeroImageVariant[]> {
  return Promise.all(
    widths.map(async (width) => ({
      width,
      image: await getImage({
        src: imagens.hero,
        width,
        format: "webp",
      }),
    }))
  );
}

function createSrcSet(variants: readonly HeroImageVariant[]) {
  return variants
    .map((variant) => `${variant.image.src} ${variant.width}w`)
    .join(", ");
}

async function createHeroImageSources(): Promise<HeroImageSources> {
  const [desktopVariants, mobileVariants] = await Promise.all([
    createImageVariants(heroDesktopWidths),
    createImageVariants(heroMobileWidths),
  ]);

  const desktopFallback =
    desktopVariants[desktopVariants.length - 1]?.image;
  const mobileFallback =
    mobileVariants[mobileVariants.length - 1]?.image;

  if (!desktopFallback || !mobileFallback) {
    throw new Error("Hero image variants could not be generated.");
  }

  const desktopSrcSet = createSrcSet(desktopVariants);
  const mobileSrcSet = createSrcSet(mobileVariants);
  const preloadSrcSet = createSrcSet([
    ...mobileVariants,
    ...desktopVariants.filter((variant) => variant.width > 768),
  ]);

  return {
    desktopSrcSet,
    mobileSrcSet,
    mobileFallback,
    width: imagens.hero.width,
    height: imagens.hero.height,
    preloadImages: [
      {
        href: mobileFallback.src,
        srcset: preloadSrcSet,
        sizes: "100vw",
        type: "image/webp",
        fetchpriority: "high",
      },
    ],
  };
}

export function getHeroImageSources() {
  heroImageSourcesPromise ??= createHeroImageSources();

  return heroImageSourcesPromise;
}
