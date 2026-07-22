export type PortfolioCategory = "all" | "sketch" | "engineering" | "animation" | "twod" | "threed";

export interface PortfolioItem {
  id: string;
  title: string;
  category: "sketch" | "engineering" | "animation" | "twod" | "threed";
  imageUrl: string;
  videoUrl?: string; // Standard video URL (if any) or YouTube embed ID
  youtubeId?: string; // YouTube embed ID (e.g. dQw4w9WgXcQ)
  description: string;
  year: string;
  details: string; // e.g., "A1 Drafting Paper, 2B pencil" or "Blender, Cycles"
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // e.g. "DraftingTable", "PenTool", etc. (lucide icons)
  features: string[];
}
