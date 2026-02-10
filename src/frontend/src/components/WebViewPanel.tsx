import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ExternalLink, AlertCircle, Globe } from 'lucide-react';

export default function WebViewPanel() {
  const [url, setUrl] = useState('');
  const [currentUrl, setCurrentUrl] = useState('');
  const [embedError, setEmbedError] = useState(false);
  const [validationError, setValidationError] = useState('');

  const isValidUrl = (urlString: string): boolean => {
    try {
      const urlObj = new URL(urlString);
      return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const normalizeUrl = (urlString: string): string => {
    const trimmed = urlString.trim();
    if (!trimmed) return '';
    
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed;
    }
    
    return `https://${trimmed}`;
  };

  const handleGo = () => {
    setValidationError('');
    setEmbedError(false);

    if (!url.trim()) {
      setValidationError('Please enter a URL');
      return;
    }

    const normalizedUrl = normalizeUrl(url);
    
    if (!isValidUrl(normalizedUrl)) {
      setValidationError('Please enter a valid URL (e.g., example.com or https://example.com)');
      return;
    }

    setCurrentUrl(normalizedUrl);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleGo();
    }
  };

  const handleIframeError = () => {
    setEmbedError(true);
  };

  const openInNewTab = () => {
    if (currentUrl) {
      window.open(currentUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Enter URL (e.g., example.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10 bg-background/50"
          />
        </div>
        <Button onClick={handleGo} className="gap-2">
          Go
        </Button>
      </div>

      {validationError && (
        <Alert variant="destructive" className="border-destructive/50 bg-destructive/10">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="ml-2">{validationError}</AlertDescription>
        </Alert>
      )}

      {currentUrl && !embedError && (
        <div className="relative w-full h-[600px] rounded-lg overflow-hidden border border-border bg-background/30">
          <iframe
            src={currentUrl}
            className="w-full h-full"
            title="Web View"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
            onError={handleIframeError}
          />
        </div>
      )}

      {embedError && currentUrl && (
        <Alert className="border-accent/30 bg-accent/10">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="ml-2">
            <div className="space-y-3">
              <p>
                This website cannot be embedded due to security restrictions (X-Frame-Options or Content Security Policy). 
                You can open it in a new browser tab instead.
              </p>
              <Button onClick={openInNewTab} variant="outline" className="gap-2">
                <ExternalLink className="w-4 h-4" />
                Open in New Tab
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
