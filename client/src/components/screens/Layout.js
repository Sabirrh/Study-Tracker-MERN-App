import Navbar from '../screens/Navbar';

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main>
        {children}
      </main>
    </div>
  );
}
