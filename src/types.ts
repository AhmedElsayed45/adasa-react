export type CategoryName =
  | "إضاءة"
  | "بورتريه"
  | "مناظر طبيعية"
  | "تقنيات"
  | "معدات";

export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: CategoryName;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

export interface Category {
  name: CategoryName;
  count: number;
  color: "emerald" | "purple" | "blue" | "orange";
}

export interface SiteInfo {
  name: string;
  tagline: string;
  description: string;
  email: string;
  social: {
    twitter: string;
    github: string;
    linkedin: string;
    youtube: string;
  };
}

export interface BlogData {
  posts: Post[];
  categories: Category[];
  siteInfo: SiteInfo;
}
