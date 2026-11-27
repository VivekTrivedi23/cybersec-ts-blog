export interface CommentItem {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  readTime: string;
  excerpt: string;
  content: string[];
  codeSnippet?: CodeSnippet;
  tags: string[];
  featured?: boolean;
  isCustom?: boolean;
}
