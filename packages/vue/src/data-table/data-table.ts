export interface DataColumn {
  key: string;
  label: string;
  sortable?: boolean;
  align?: 'start' | 'end';
}

export interface DataFilter {
  key: string;
  label: string;
  options: string[];
}
