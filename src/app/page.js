"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/me`, {
          withCredentials: true,
        });
        if (!mounted) return;
        if (res.data.user.role === "admin") router.replace("/dashboard/admin");
        else router.replace("/dashboard/user");
      } catch {
        if (!mounted) return;
        router.replace("/login");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-950 dark:to-black">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-zinc-200 dark:border-zinc-800 border-t-foreground rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground">Loading…</p>
        </div>
      </div>
    );
  }

  return null;
}