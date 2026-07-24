/**
 * KidMind AI — Route Protection RoleGuard
 * Validates active sessions and authorized role parameters. Redirects unauthorized attempts.
 */

"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore, UserRole } from "../../store/authStore";

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

export default function RoleGuard({ children, allowedRoles }: RoleGuardProps) {
  const { user, isAuthenticated, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated || !user) {
      router.push("/auth/login");
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      // Redirect to their respective correct dashboard
      if (user.role === "student") {
        router.push("/student/dashboard");
      } else if (user.role === "parent") {
        router.push("/parent/dashboard");
      } else if (user.role === "teacher") {
        router.push("/teacher/dashboard");
      } else if (user.role === "admin") {
        router.push("/admin/dashboard");
      }
    }
  }, [user, isAuthenticated, isLoading, allowedRoles, router]);

  // Loading skeleton screen for smooth child transitions
  if (isLoading || !isAuthenticated || !user || !allowedRoles.includes(user.role)) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-[var(--background)] min-h-[70vh]">
        <div className="max-w-md w-full flex flex-col items-center gap-4 text-center">
          {/* Animated pulsing brain loading bubble */}
          <div className="relative w-16 h-16 bg-primary-purple/10 rounded-full flex items-center justify-center text-3xl animate-bounce">
            🧠
            <div className="absolute inset-0 rounded-full border-4 border-primary-purple border-t-transparent animate-spin"></div>
          </div>
          
          <div className="space-y-2 w-full mt-2">
            <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-full w-2/3 mx-auto animate-pulse"></div>
            <div className="h-4 bg-slate-100 dark:bg-slate-800/60 rounded-full w-1/2 mx-auto animate-pulse"></div>
          </div>
          
          <span className="text-xs font-semibold text-slate-400">
            Securing learning playground...
          </span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
