export type PostMeta = {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft?: boolean;
};

export type Post = PostMeta & { slug: string };

export type ProjectMeta = {
  title: string;
  date: string;
  summary: string;
  stack: string[];
  tags?: string[];
  draft?: boolean;
};

export type Project = ProjectMeta & { slug: string };

export type LabPhoto = {
  src: string;
  alt: string;
  caption: string;
};