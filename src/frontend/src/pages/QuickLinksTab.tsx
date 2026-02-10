import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SiYoutube, SiDiscord, SiTiktok, SiRoblox } from 'react-icons/si';
import { ExternalLink, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const quickLinks = [
  {
    name: 'YouTube',
    url: 'https://www.youtube.com',
    icon: SiYoutube,
    color: 'text-red-500',
    description: 'Watch videos and live streams'
  },
  {
    name: 'Discord',
    url: 'https://discord.com',
    icon: SiDiscord,
    color: 'text-indigo-500',
    description: 'Chat with communities'
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com',
    icon: SiTiktok,
    color: 'text-pink-500',
    description: 'Short-form video content'
  },
  {
    name: 'Roblox',
    url: 'https://www.roblox.com',
    icon: SiRoblox,
    color: 'text-red-600',
    description: 'Play and create games'
  }
];

export default function QuickLinksTab() {
  const [selectedLink, setSelectedLink] = useState<string | null>(null);
  const [embedError, setEmbedError] = useState(false);

  const handleLinkClick = (url: string) => {
    setSelectedLink(url);
    setEmbedError(false);
  };

  const handleIframeError = () => {
    setEmbedError(true);
  };

  const openInNewTab = () => {
    if (selectedLink) {
      window.open(selectedLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-accent/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Quick Links</CardTitle>
          <CardDescription className="text-base">
            Access popular platforms instantly. Click any link to open it in-app.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Button
                  key={link.name}
                  onClick={() => handleLinkClick(link.url)}
                  variant="outline"
                  className="h-auto flex-col gap-3 p-6 hover:bg-accent/20 hover:border-accent transition-all"
                >
                  <Icon className={`w-12 h-12 ${link.color}`} />
                  <div className="text-center">
                    <div className="font-semibold text-lg">{link.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">{link.description}</div>
                  </div>
                </Button>
              );
            })}
          </div>

          {selectedLink && !embedError && (
            <div className="relative w-full h-[600px] rounded-lg overflow-hidden border border-border bg-background/30">
              <iframe
                src={selectedLink}
                className="w-full h-full"
                title="Quick Link Content"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                onError={handleIframeError}
              />
            </div>
          )}

          {embedError && selectedLink && (
            <Alert className="border-accent/30 bg-accent/10">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="ml-2">
                <div className="space-y-3">
                  <p>
                    This site cannot be embedded due to security restrictions. Click below to open it in a new tab.
                  </p>
                  <Button onClick={openInNewTab} variant="outline" className="gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Open in New Tab
                  </Button>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
