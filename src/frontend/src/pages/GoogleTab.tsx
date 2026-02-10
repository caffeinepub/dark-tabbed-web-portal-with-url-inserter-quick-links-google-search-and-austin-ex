import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, ExternalLink, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function GoogleTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchUrl, setSearchUrl] = useState('');
  const [embedError, setEmbedError] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    const url = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}&igu=1`;
    setSearchUrl(url);
    setEmbedError(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleIframeError = () => {
    setEmbedError(true);
  };

  const openInNewTab = () => {
    if (searchUrl) {
      window.open(searchUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-accent/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Search className="w-6 h-6" />
            Google Search
          </CardTitle>
          <CardDescription className="text-base">
            Search the web with Google. No login required.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Enter your search query..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-background/50"
            />
            <Button onClick={handleSearch} className="gap-2">
              <Search className="w-4 h-4" />
              Search
            </Button>
          </div>

          {searchUrl && !embedError && (
            <div className="relative w-full h-[600px] rounded-lg overflow-hidden border border-border bg-background/30">
              <iframe
                src={searchUrl}
                className="w-full h-full"
                title="Google Search Results"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                onError={handleIframeError}
              />
            </div>
          )}

          {embedError && (
            <Alert className="border-accent/30 bg-accent/10">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="ml-2">
                <div className="space-y-3">
                  <p>
                    Google cannot be embedded directly due to security restrictions. Click below to open your search in a new tab.
                  </p>
                  <Button onClick={openInNewTab} variant="outline" className="gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Open Google in New Tab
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
