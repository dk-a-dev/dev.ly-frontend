import { Palette, Check } from 'lucide-react';

interface Theme {
  id: string;
  name: string;
  colors: {
    background: string;
    foreground: string;
    primary: string;
    secondary: string;
    accent: string;
  };
}

interface ThemeSelectorProps {
  themes: Theme[];
  currentTheme: Theme;
  onSelect: (id: string) => void;
}

export default function ThemeSelector({ themes, currentTheme, onSelect }: ThemeSelectorProps) {
  return (
    <section className="pt-6">
      <h2 className="text-2xl font-bold mb-6 text-theme-foreground flex items-center gap-2">
        <Palette className="w-6 h-6 text-theme-accent" />
        Choose your Theme
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className={`group relative flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
              currentTheme.id === t.id
                ? "border-theme-primary shadow-lg scale-105"
                : "border-theme-bubble2 hover:border-theme-bubble3 opacity-80 hover:opacity-100"
            }`}
            style={{
              backgroundColor: t.colors.background,
            }}
            title={t.name}
          >
            {/* Active Indicator */}
            {currentTheme.id === t.id && (
              <div className="absolute top-2 right-2 bg-theme-primary text-white rounded-full p-1 shadow-sm">
                <Check className="w-3 h-3" />
              </div>
            )}

            {/* Color Bubbles Preview */}
            <div className="flex gap-1 mb-1">
              <div 
                className="w-4 h-4 rounded-full shadow-sm" 
                style={{ backgroundColor: t.colors.primary }} 
              />
              <div 
                className="w-4 h-4 rounded-full shadow-sm" 
                style={{ backgroundColor: t.colors.secondary }} 
              />
               <div 
                className="w-4 h-4 rounded-full shadow-sm" 
                style={{ backgroundColor: t.colors.accent }} 
              />
            </div>

             {/* Name */}
            <span 
              className="font-medium text-sm transition-colors"
              style={{ color: t.colors.foreground }}
            >
              {t.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
