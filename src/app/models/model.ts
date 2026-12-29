export interface Model {
  id: string;
  name: string;
  provider: string;
  type: string;
  contextWindow: number;
  inputPrice: number;
  outputPrice: number;
  releasedAt: string;
  status: 'available' | 'preview' | 'deprecated';
  openWeights: boolean;
  description: string;
}
