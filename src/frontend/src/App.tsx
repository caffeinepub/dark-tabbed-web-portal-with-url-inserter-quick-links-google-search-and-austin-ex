import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Home, Globe, Link2, Sparkles } from 'lucide-react';
import HomeTab from './pages/HomeTab';
import GoogleTab from './pages/GoogleTab';
import QuickLinksTab from './pages/QuickLinksTab';
import AustinExecutorTab from './pages/AustinExecutorTab';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-accent-foreground via-primary to-accent-foreground bg-clip-text text-transparent">
            Galaxy Portal
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6 bg-card/50 backdrop-blur-sm">
            <TabsTrigger value="home" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger value="google" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline">Google</span>
            </TabsTrigger>
            <TabsTrigger value="quick-links" className="flex items-center gap-2">
              <Link2 className="w-4 h-4" />
              <span className="hidden sm:inline">Quick Links</span>
            </TabsTrigger>
            <TabsTrigger value="austin-executor" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Austin Executor</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="mt-0">
            <HomeTab />
          </TabsContent>

          <TabsContent value="google" className="mt-0">
            <GoogleTab />
          </TabsContent>

          <TabsContent value="quick-links" className="mt-0">
            <QuickLinksTab />
          </TabsContent>

          <TabsContent value="austin-executor" className="mt-0">
            <AustinExecutorTab />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} · Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'galaxy-portal'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
