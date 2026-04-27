import { HeroSection, LoginCard } from '../components/LoginParts.tsx';

export function Login() {
  return (
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center px-6">
      <div className="relative grid grid-cols-12 gap-8 w-full max-w-[1280px] items-center">
        <HeroSection />
        <LoginCard />
      </div>
    </div>
  );
}
