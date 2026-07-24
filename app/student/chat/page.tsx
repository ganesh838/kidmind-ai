/**
 * KidMind AI — Chat Page
 * Binds ChatInterface inside RoleGuard checks.
 */

"use client";

import React from "react";
import Navbar from "../../../components/layout/Navbar";
import RoleGuard from "../../../components/layout/RoleGuard";
import ChatInterface from "../../../components/chat/ChatInterface";

export default function StudentChatPage() {
  return (
    <RoleGuard allowedRoles={["student"]}>
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#E3F2FD] to-[#F3E5F5] dark:from-[#0D1117] dark:to-[#0F172A] min-h-screen">
        <Navbar />
        <main className="flex-1 flex flex-col p-4 sm:p-6 overflow-hidden">
          <ChatInterface />
        </main>
      </div>
    </RoleGuard>
  );
}
