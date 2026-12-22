export interface FilterChoice {
  key: string;
  label: string;
  options: string[];
}

export interface FilterChange {
  search: string;
  values: Record<string, string>;
}
