import imgClassic from "@/assets/card-style-classic.jpg";
import imgGradient from "@/assets/card-style-gradient.jpg";
import imgMonochrome from "@/assets/card-style-monochrome.jpg";
import imgAbstract from "@/assets/card-style-abstract.jpg";
import imgNeon from "@/assets/card-style-neon.jpg";
import img3d from "@/assets/card-style-3d.jpg";

export type CardStyleId =
  | "classic"
  | "gradient"
  | "monochrome"
  | "abstract"
  | "neon"
  | "3d";

export const CARD_STYLES: { id: CardStyleId; name: string; src: string }[] = [
  { id: "classic", name: "Классик", src: imgClassic },
  { id: "gradient", name: "Градиент", src: imgGradient },
  { id: "monochrome", name: "Моно", src: imgMonochrome },
  { id: "abstract", name: "Абстракт", src: imgAbstract },
  { id: "neon", name: "Неон", src: imgNeon },
  { id: "3d", name: "3D", src: img3d },
];

export const DEFAULT_CARD_STYLE_ID: CardStyleId = "gradient";

export function cardStyleImageUrl(id: CardStyleId): string {
  return CARD_STYLES.find((s) => s.id === id)?.src ?? imgGradient;
}
