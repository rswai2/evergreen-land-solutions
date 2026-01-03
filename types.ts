
export interface Service {
  id: string;
  title: string;
  description: string;
  benefit: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface BeforeAfter {
  id: string;
  before: string;
  after: string;
  title: string;
}

export enum ModalType {
  QUOTE = 'QUOTE',
  AUDIT = 'AUDIT',
  CV = 'CV',
  NONE = 'NONE'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
}

export interface User {
  id: string;
  email: string;
  password_hash: string;
}
