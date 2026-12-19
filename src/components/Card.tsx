import React from "react";

interface CardProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function Card({ title, description, children }: CardProps) {
  return (
    <div className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
      <h3 className="font-semibold text-lg text-white">{title}</h3>
      <p className="text-sm text-zinc-400">{description}</p>
      {children}
    </div>
  );
}
