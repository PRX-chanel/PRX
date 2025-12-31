
export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string; // Base64 encoded image
  liveUrl?: string;
  tags: string[];
  date: string;
}

export enum RequestStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
}

export interface CollaborationRequest {
  id: string;
  name: string;
  email: string;
  message: string;
  status: RequestStatus;
  date: string;
}
   