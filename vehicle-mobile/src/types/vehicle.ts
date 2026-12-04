export interface Vehicle {
  id: number;
  plate_number: string;
  brand: string;
  model: string;
  status: string;
  officer_note?: string | null;
  image_path : string
}