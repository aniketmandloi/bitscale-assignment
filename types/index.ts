export interface Person {
  id: number;
  name: string;
  updatedAt: string;
  companyName: string;
  companyLogo: string;
  companyWebsite: string;
  linkedinUrl: string;
  emailStatus: "found" | "not_met";
}

export interface GridConfig {
  totalRows: number;
  visibleColumns: number;
  totalColumns: number;
  isRunning: boolean;
  progress: number;
}
