import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Code, Zap } from 'lucide-react';

export default function AustinExecutorTab() {
  return (
    <div
      className="relative min-h-[calc(100vh-12rem)] -mx-4 -my-6 px-4 py-6"
      style={{
        backgroundImage: 'url(/assets/generated/austin-galaxy-bg.dim_1920x1080.gif)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px]" />
      
      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <Card className="border-accent/30 bg-card/80 backdrop-blur-md shadow-2xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-accent/20 border-2 border-accent">
                <Sparkles className="w-12 h-12 text-accent-foreground" />
              </div>
            </div>
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-accent-foreground via-primary to-accent-foreground bg-clip-text text-transparent">
              Austin Executor
            </CardTitle>
            <CardDescription className="text-lg mt-2">
              Experience the cosmos of possibilities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 rounded-lg bg-accent/10 border border-accent/30">
                <div className="flex items-center gap-3 mb-3">
                  <Code className="w-6 h-6 text-accent-foreground" />
                  <h3 className="text-xl font-semibold">Stellar Interface</h3>
                </div>
                <p className="text-muted-foreground">
                  Navigate through a cosmic interface designed for seamless exploration across the digital universe.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-accent/10 border border-accent/30">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-6 h-6 text-accent-foreground" />
                  <h3 className="text-xl font-semibold">Lightning Fast</h3>
                </div>
                <p className="text-muted-foreground">
                  Experience blazing speed as you traverse the galaxy of web content with instant access.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-lg bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/30 text-center">
              <Sparkles className="w-16 h-16 mx-auto mb-4 text-accent-foreground animate-pulse" />
              <h3 className="text-2xl font-bold mb-2">Welcome to the Galaxy</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Austin Executor brings you a unique browsing experience with a cosmic theme. 
                Explore the web through our portal and discover content across the digital universe.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
