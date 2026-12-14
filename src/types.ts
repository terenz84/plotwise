export type Crop = {
  id: string;
  name: string;
  category: string;
  emoji: string;
  spacingCm: number;
  rowSpacingCm: number;
  color: string;
  season: string;
  tip: string;
};

export type PlantingRow = {
  cropId: string;
  cropName: string;
  emoji: string;
  color: string;
  spacingCm: number;
  rowSpacingCm: number;
  plants: number;
  yCm: number;
};

export type PlantingPlan = {
  widthCm: number;
  lengthCm: number;
  areaM2: number;
  rows: PlantingRow[];
  totalPlants: number;
};
