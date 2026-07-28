'use client';

import Link from "next/link";
import { ButtonHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";
import { UrlObject } from "url";
import { cn } from "../utils/fe";
import { get } from "octanejs";

export type typeButtonProps = {
  isLoading?: boolean | any;
  isResponsive?: boolean;
  href?: string | UrlObject;
  variant?: 'btn' | 'btn-flat' | 'btn-outline' | 'btn-ghost' | 'btn-emerald' | 'btn-elysia';
  children?: ReactNode;
} & Omit<
  DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>,
  'isLoading'
>;

export default function Button({
  className,
  children,
  isLoading,
  disabled,
  isResponsive,
  variant = 'btn',
  href,
  ...props
}: typeButtonProps) {
  const loading: boolean = Boolean(
    typeof isLoading === 'object' && isLoading !== null && 'get' in isLoading
      ? get(isLoading as any)
      : Boolean(isLoading)
  );

  const Tag: any = href ? Link : 'button';

  return (
    <Tag
      className={cn(
        "inline-flex items-center justify-center font-sans text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 gap-2 h-10 px-5 border",
        {
          'bg-[#ec4899] hover:bg-[#db2777] text-white border-[#ec4899] shadow-md shadow-pink-500/20 font-bold':
            variant === 'btn' || variant === 'btn-elysia',

          'bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border-slate-700/80':
            variant === 'btn-flat',

          'bg-slate-900/60 hover:bg-slate-800/80 text-pink-300 border-pink-500/30 hover:border-pink-500/60 shadow-2xs':
            variant === 'btn-outline',

          'bg-transparent hover:bg-slate-800/50 text-slate-300 border-transparent':
            variant === 'btn-ghost',

          'opacity-75 cursor-not-allowed': loading,
          'w-full sm:w-auto': isResponsive,
        },
        className
      )}
      disabled={loading || disabled}
      href={href}
      {...props}
    >
      {loading && (
        <span className="inline-flex items-center justify-center">
          <span className="h-3.5 w-3.5 rounded-full border-2 border-current border-t-transparent animate-spin" />
        </span>
      )}
      {children}
    </Tag>
  );
}
