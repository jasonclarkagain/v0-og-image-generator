export interface Position {
  x: number
  y: number
}

export interface TextEffects {
  shadow: {
    enabled: boolean
    offsetX: number
    offsetY: number
    blur: number
    color: string
  }
  outline: {
    enabled: boolean
    width: number
    color: string
  }
}

export interface TextElement {
  id: string
  type: "name" | "email" | "phone" | "website" | "twitter" | "linkedin" | "github" | "instagram" | "custom"
  content: string
  position: Position
  fontFamily: string
  fontSize: number
  fontWeight: number
  color: string
  backgroundColor: string
  showBackground: boolean
  textAlign: "left" | "center" | "right"
  showIcon: boolean
  rotation: number
  letterSpacing: number
  lineHeight: number
  locked: boolean
  zIndex: number
  effects: TextEffects
}

export interface ShapeElement {
  id: string
  type: "rectangle" | "circle" | "line" | "divider-horizontal" | "divider-vertical"
  position: Position
  width: number
  height: number
  fill: string
  stroke: string
  strokeWidth: number
  opacity: number
  rotation: number
  locked: boolean
  zIndex: number
  borderRadius?: number
}

export interface ImageElement {
  id: string
  type: "image"
  position: Position
  width: number
  height: number
  imageUrl: string
  opacity: number
  rotation: number
  locked: boolean
  zIndex: number
  borderRadius: number
  objectFit: "cover" | "contain" | "fill"
}

export type CanvasElement = TextElement | ShapeElement | ImageElement

export function isTextElement(element: CanvasElement | null | undefined): element is TextElement {
  return element != null && "content" in element && "fontFamily" in element
}

export function isShapeElement(element: CanvasElement | null | undefined): element is ShapeElement {
  return element != null && "fill" in element && "stroke" in element
}

export function isImageElement(element: CanvasElement | null | undefined): element is ImageElement {
  return element != null && "imageUrl" in element && "objectFit" in element
}

export interface BackgroundConfig {
  type: "solid" | "gradient" | "image" | "pattern"
  color: string
  gradient: string
  imageUrl: string
  imagePosition: "cover" | "contain" | "center"
  imageBlur: number
  overlay: {
    enabled: boolean
    color: string
    opacity: number
  }
  pattern: {
    type: "dots" | "grid" | "waves" | "diagonal" | "cross"
    color: string
    size: number
    opacity: number
  }
}

export interface HistoryState {
  elements: CanvasElement[]
  background: BackgroundConfig
}

export interface Template {
  id: string
  name: string
  description: string
  background: BackgroundConfig
  elements: CanvasElement[]
}

export interface ProjectData {
  version: string
  name: string
  elements: CanvasElement[]
  background: BackgroundConfig
  createdAt: string
  updatedAt: string
}

export const FONT_OPTIONS = [
  { label: "Geist Sans", value: "Geist, sans-serif" },
  { label: "Geist Mono", value: "Geist Mono, monospace" },
  { label: "System UI", value: "system-ui, sans-serif" },
  { label: "Serif", value: "Georgia, serif" },
]

export const FONT_SIZES = [
  { label: "XS", value: 14 },
  { label: "SM", value: 18 },
  { label: "MD", value: 24 },
  { label: "LG", value: 32 },
  { label: "XL", value: 48 },
  { label: "2XL", value: 64 },
]

export const FONT_WEIGHTS = [
  { label: "Normal", value: 400 },
  { label: "Medium", value: 500 },
  { label: "Semibold", value: 600 },
  { label: "Bold", value: 700 },
]

export const GRADIENT_PRESETS = [
  { name: "Midnight", value: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" },
  { name: "Sunset", value: "linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)" },
  { name: "Ocean", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
  { name: "Forest", value: "linear-gradient(135deg, #134e5e 0%, #71b280 100%)" },
  { name: "Coral", value: "linear-gradient(135deg, #ee9ca7 0%, #ffdde1 100%)" },
  { name: "Slate", value: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)" },
  { name: "Aurora", value: "linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)" },
  { name: "Ember", value: "linear-gradient(135deg, #f12711 0%, #f5af19 100%)" },
]

export const PATTERN_PRESETS = [
  { name: "Dots", type: "dots" as const },
  { name: "Grid", type: "grid" as const },
  { name: "Waves", type: "waves" as const },
  { name: "Diagonal", type: "diagonal" as const },
  { name: "Cross", type: "cross" as const },
]

export const DEFAULT_TEXT_EFFECTS: TextEffects = {
  shadow: {
    enabled: false,
    offsetX: 2,
    offsetY: 2,
    blur: 4,
    color: "rgba(0,0,0,0.5)",
  },
  outline: {
    enabled: false,
    width: 2,
    color: "#000000",
  },
}

export const DEFAULT_BACKGROUND: BackgroundConfig = {
  type: "gradient",
  color: "#1a1a2e",
  gradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)",
  imageUrl: "",
  imagePosition: "cover",
  imageBlur: 0,
  overlay: {
    enabled: false,
    color: "#000000",
    opacity: 0.5,
  },
  pattern: {
    type: "dots",
    color: "#ffffff",
    size: 20,
    opacity: 0.1,
  },
}
