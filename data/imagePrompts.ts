import { ExpressionKey } from '@/lib/game/types';

const baseStyle = `adult woman gyaru VTuber, age 22, cute and glamorous, slight playful seduction, non-explicit, streamer-ready fashion, pink black white with neon accents, high quality face and hair, expressive eyes, anime-inspired polished illustration`;
const negative = `nude, explicit sexual content, childlike, underage, school uniform fetish, cheap AI look, blurry, extra fingers, bad hands, distorted face, watermark, text, logo artifacts`;

export const promptMap: Record<ExpressionKey, string> = {
  base: `${baseStyle}, confident neutral expression, upper-body character portrait, clean background`,
  smile: `${baseStyle}, warm smile, cheerful eye contact, subtle blush`,
  wink: `${baseStyle}, playful wink, energetic pose, idol-like charm`,
  embarrassed: `${baseStyle}, embarrassed expression, shy smile, gentle blush, tasteful`,
  streamingOutfit: `${baseStyle}, alternate streaming outfit with stylish jacket and accessories, fanservice vibe but tasteful`
};

export const negativePrompt = negative;
