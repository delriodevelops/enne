import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'contribute' | 'ghost' | 'inverse';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
}

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] hover:opacity-90 border border-transparent',
  secondary:
    'bg-transparent text-[var(--ink-primary)] border border-[var(--surface-border)] hover:bg-[var(--surface-muted)]',
  contribute:
    'bg-[#BF282D] text-[#FCFAF6] hover:bg-[#A52024] border border-transparent',
  ghost:
    'bg-transparent text-[var(--ink-primary)] hover:bg-[var(--surface-muted)] border border-transparent',
  inverse:
    'bg-[#F5F1E8] text-[#181818] hover:bg-[#EBE6DA] border border-transparent',
};

const BUTTON_SIZES = {
  sm: 'px-3.5 py-2 text-xs font-medium min-h-[36px]',
  md: 'px-5 py-2.5 text-sm font-medium min-h-[40px]',
  lg: 'px-6 py-3 text-sm font-medium min-h-[44px]',
};

export function MineralButton({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[2px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className
      )}
      {...props}
    />
  );
}

interface LinkButtonProps extends React.ComponentProps<typeof Link> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function MineralLinkButton({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-[2px] whitespace-nowrap shrink-0 transition-colors duration-150',
        BUTTON_VARIANTS[variant],
        BUTTON_SIZES[size],
        className
      )}
      {...props}
    />
  );
}

export function MineralInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'w-full min-h-[42px] px-3.5 py-2 rounded-[2px] bg-[var(--surface-elevated)] border border-[var(--surface-border)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors hover:border-[var(--ink-secondary)] focus:border-[var(--ink-primary)]',
        className
      )}
      {...props}
    />
  );
}

export function MineralSelect({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'w-full min-h-[42px] px-3.5 py-2 rounded-[2px] bg-[var(--surface-elevated)] border border-[var(--surface-border)] text-sm text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-secondary)] focus:border-[var(--ink-primary)]',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function MineralTextarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full px-3.5 py-2.5 rounded-[2px] bg-[var(--surface-elevated)] border border-[var(--surface-border)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors hover:border-[var(--ink-secondary)] focus:border-[var(--ink-primary)]',
        className
      )}
      {...props}
    />
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'border border-[var(--surface-border-subtle)] bg-[var(--surface-elevated)] p-8 md:p-12',
        className
      )}
    >
      <p className="text-lg font-semibold text-[var(--ink-primary)] editorial-balance">{title}</p>
      <p className="mt-2 max-w-2xl text-sm md:text-base leading-relaxed text-[var(--ink-secondary)]">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function EditorialKicker({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]',
        className
      )}
    >
      {children}
    </p>
  );
}
