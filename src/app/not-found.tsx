import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center h-[calc(100vh-200px)]">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-blue-50 mb-4">
          <FileQuestion className="h-8 w-8 text-blue-400" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-2">404</h1>
        <h2 className="text-lg font-medium text-foreground mb-1">页面不存在</h2>
        <p className="text-sm text-muted-foreground mb-6">
          你访问的页面可能已被移除或地址输入有误
        </p>
        <Link href="/leads">
          <Button variant="default">返回首页</Button>
        </Link>
      </div>
    </div>
  );
}
