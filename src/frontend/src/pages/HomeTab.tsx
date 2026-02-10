import WebViewPanel from '../components/WebViewPanel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomeTab() {
  return (
    <div className="space-y-6">
      <Card className="border-accent/20 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome to Galaxy Portal</CardTitle>
          <CardDescription className="text-base">
            Navigate the web without leaving this page. Enter any URL below to browse in-app.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WebViewPanel />
        </CardContent>
      </Card>
    </div>
  );
}
