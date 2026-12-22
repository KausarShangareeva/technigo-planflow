export interface FeedbackForm {
  name: string;
  rating: number;
  message: string;
}

export interface FeedbackEntry extends FeedbackForm {
  id: string;
  createdAt: string;
}
