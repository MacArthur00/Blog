// Database entity models
export interface Category {
  id: number;
  name: string;
  id_user: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Tag {
  id: number;
  name: string;
  id_user: number;
  id_post?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  date_update: Date;
  id_user: number;
  id_tag?: number;
  excerpt?: string;
  category?: string;
  tags?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}