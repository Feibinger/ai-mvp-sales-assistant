"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="flex items-center justify-center h-screen bg-background">
        <div className="text-center max-w-md">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-red-50 mb-4">
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">系统错误</h1>
          <p className="text-sm text-muted-foreground mb-6">
            {error.message || "应用遇到了一个严重错误"}
          </p>
          <Button onClick={reset} variant="default">
            重试
          </Button>
        </div>
      </body>
    </html>
  );
}
