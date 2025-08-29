import { ReactNode } from 'react';

// Re-export common types for components
export type {
  Post,
  Comment,
  PostProps,
  PostModalProps,
  CommentsModalProps,
  HashTagsProps,
  UserProfile,
  ShareContextType,
  PostsContextType,
} from '../types';

// Additional component-specific types
export interface NavbarProps {
  className?: string;
}

export interface FooterProps {
  className?: string;
}

export interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export interface VoteProps {
  likes: number;
  postId: number;
  onVote?: (likes: number) => void;
}