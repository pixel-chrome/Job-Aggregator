import { GridBackground } from './components/GridBackground';
import { Login } from './pages/Login';

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-black">
      <GridBackground />
      <Login />
    </div>
  );
}
