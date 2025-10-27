export interface InitialProps {
  route?:any
  navigation?:any
}

export interface Event {
  id: number;
  name: string;
  date: string;
  description: string;
}

export interface Guest {
  id: number;
  name: string;
  company: string;
}
