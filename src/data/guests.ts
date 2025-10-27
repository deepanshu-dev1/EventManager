import { Guest } from '../types/types';

const guests: Guest[] = Array.from({ length: 1500 }, (_, i) => ({
  id: i + 1,
  name: `Guest ${i + 1}`,
  company: `Company ${Math.ceil(Math.random() * 100)}`,
}));

export default guests;
