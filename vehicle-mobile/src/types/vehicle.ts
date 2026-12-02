export interface Vehicle {
  id: number;
  plateNumber: string;
  brand: string;
  model: string;
  status: string;
  officerNote?: string | null;
}