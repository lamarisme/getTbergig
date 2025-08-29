// Hook-specific type definitions

export interface UseShareReturn {
  share: (content: string) => Promise<void>;
  isSharing: boolean;
  error: string | null;
}

export interface ShareOptions {
  title?: string;
  text?: string;
  url?: string;
}