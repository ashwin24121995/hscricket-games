import { Link } from "wouter";
import { getLoginUrl } from "@/const";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  titleHighlight?: string; // Part of title to highlight in green
}

export default function PageHero({ title, subtitle, titleHighlight }: PageHeroProps) {
  // Split title if highlight is provided
  const renderTitle = () => {
    if (titleHighlight && title.includes(titleHighlight)) {
      const parts = title.split(titleHighlight);
      return (
        <>
          {parts[0]}<span className="text-green-400">{titleHighlight}</span>{parts[1]}
        </>
      );
    }
    return title;
  };

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Dot Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      />
      
      {/* Header Area (Logo + Buttons) */}
      <div className="relative container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <img 
              src="/logo-hero.png" 
              alt="HS Cricket Fantasy" 
              className="h-29 cursor-pointer"
            />
          </Link>
          <div className="flex items-center gap-4">
            <a
              href={getLoginUrl()}
              className="px-6 py-2 text-white border border-white/30 rounded-lg hover:bg-white/10 transition-all"
            >
              Login
            </a>
            <a
              href={getLoginUrl()}
              className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
            >
              Register
            </a>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          {renderTitle()}
        </h1>
        {subtitle && (
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
