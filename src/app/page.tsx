import HomePage from './[locale]/page';

export default function Home() {
  // Render the English locale page directly
  return <HomePage params={Promise.resolve({ locale: 'en' })} />;
}
