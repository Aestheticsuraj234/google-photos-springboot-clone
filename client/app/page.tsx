"use client";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { useLogout } from "@/hooks/use-auth";
import Image from "next/image";

export default function Home() {
  const logoutMutation = useLogout()
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    <ModeToggle />
    <Button onClick={() => logoutMutation.mutate()}>Logout</Button>
    </div>
  );
}
