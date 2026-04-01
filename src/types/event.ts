export interface Event {
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  description: string;
  image?: string;
  tags?: string[];
}
