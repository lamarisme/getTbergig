// Common type definitions for the application

export interface Post {
  id: number;
  content: string;
  likes: number;
  created_at: string;
  age?: number;
  gender?: 'man' | 'woman';
  comments: Comment[];
}

export interface Comment {
  id: number;
  content: string;
  likes: number;
  created_at: string;
  post_id: number;
}

export interface PostsQueryVariables {
  limit?: number;
  offset?: number;
  order_by?: PostOrderBy[];
  where?: PostBoolExp;
}

export interface PostOrderBy {
  id?: 'asc' | 'desc';
  likes?: 'asc' | 'desc';
  created_at?: 'asc' | 'desc';
}

export interface PostBoolExp {
  post_hashtags?: {
    hashtag: {
      name: {
        _eq: string;
      };
    };
  };
}

export interface UserProfile {
  age: number;
  gender: 'man' | 'woman';
}

export interface ShareContextType {
  share: (content: string) => void;
}

export interface PostsContextType {
  posts: Post[];
  loading: boolean;
  error?: Error;
  refetch: () => void;
}

// Component prop types
export interface PostProps {
  children: React.ReactNode;
  likes: number;
  id: number;
  createdAt: string;
  onClick: (id: number) => void;
  comments: number;
  age?: number;
  gender?: 'man' | 'woman';
  headless?: boolean;
}

export interface PostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface CommentsModalProps {
  postId: number;
  isOpen: boolean;
  onClose: () => void;
}

export interface HashTagsProps {
  isOpen: boolean;
  onClose: () => void;
}