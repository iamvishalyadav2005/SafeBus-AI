'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Bus,
  Lock,
  Mail,
  ShieldCheck,
  Smartphone,
  UserCog,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  DEMO_ACCOUNTS,
  ROLE_HOME,
  useAuthStore,
} from '@/lib/store/authStore';
import type { Role } from '@/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from '@/components/common/ThemeToggle';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const ROLE_ICON: Record<Role, React.ComponentType<{ className?: string }>> = {
  admin: UserCog,
  parent: Smartphone,
  driver: Bus,
};

export default function LoginPage() {
  const router = useRouter();
  const session = useAuthStore((s) => s.session);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const loginWithCredentials = useAuthStore((s) => s.loginWithCredentials);
  const loginAsRole = useAuthStore((s) => s.loginAsRole);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'admin@safebus.demo',
      password: '',
    },
  });

  useEffect(() => {
    if (hasHydrated && session) {
      router.replace(ROLE_HOME[session.role]);
    }
  }, [hasHydrated, session, router]);

  const onSubmit = (values: LoginFormValues) => {
    setAuthError(null);
    const result = loginWithCredentials(values.email, values.password);
    if (!result.ok) {
      setAuthError(result.error);
      toast.error(result.error);
      return;
    }
    toast.success(`Signed in as ${result.session.name}`);
    router.push(ROLE_HOME[result.session.role]);
  };

  const handleQuickLogin = (role: Role) => {
    const user = loginAsRole(role);
    toast.success(`Quick demo login: ${user.name} (${role})`);
    router.push(ROLE_HOME[role]);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="fixed right-4 top-4 z-20">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-blue-600/25">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
            SafeBus AI
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            School Transport Safety, Monitoring &amp; Protection Platform
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sign in to your workspace</CardTitle>
            <CardDescription>
              Use your role credentials or select a quick demo account below.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-xs font-medium text-foreground"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="pl-9"
                    placeholder="admin@safebus.demo"
                    {...register('email')}
                  />
                </div>
                {errors.email ? (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="password"
                  className="text-xs font-medium text-foreground"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    className="pl-9"
                    placeholder="Enter password"
                    {...register('password')}
                  />
                </div>
                {errors.password ? (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.password.message}
                  </p>
                ) : null}
              </div>

              {authError ? (
                <div
                  role="alert"
                  className="rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive"
                >
                  {authError}
                </div>
              ) : null}

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                Sign In
              </Button>
            </form>

            <div className="space-y-2.5 border-t border-border pt-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-medium">Quick demo login</span>
                <span>Mock auth • Role guarded</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {DEMO_ACCOUNTS.map((acc) => {
                  const Icon = ROLE_ICON[acc.role];
                  return (
                    <Button
                      key={acc.role}
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickLogin(acc.role)}
                      className="h-auto flex-col gap-1 py-2.5"
                    >
                      <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span className="capitalize text-xs font-semibold">
                        {acc.role}
                      </span>
                    </Button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-muted/50 p-3 text-[11px] font-mono text-muted-foreground space-y-1">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => {
                      setValue('email', acc.email);
                      setValue('password', acc.password);
                    }}
                    className="flex w-full items-center justify-between text-left hover:text-foreground transition-colors cursor-pointer"
                  >
                    <span>{acc.email}</span>
                    <span>{acc.password}</span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
