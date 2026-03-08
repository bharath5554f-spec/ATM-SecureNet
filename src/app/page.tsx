'use client';

import { useState } from 'react';
import { loginAction } from './actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Shield, CreditCard, Lock, AlertCircle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const result = await loginAction(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 rounded-full bg-primary/10 mb-4 ring-1 ring-primary/20">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-headline">ATM SecureNet</h1>
          <p className="text-muted-foreground mt-2">Professional Banking Verification</p>
        </div>

        <Card className="border-border/50 shadow-xl overflow-hidden">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold font-headline text-center">Secure Login</CardTitle>
            <CardDescription className="text-center">Enter your card details to proceed</CardDescription>
          </CardHeader>
          <CardContent>
            <form id="login-form" onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Card Number</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="cardNumber"
                    name="cardNumber"
                    placeholder="1234 5678 1234 5678"
                    maxLength={16}
                    required
                    className="pl-10 h-12 text-lg font-mono tracking-widest"
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16);
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pin">PIN</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="pin"
                    name="pin"
                    type="password"
                    placeholder="••••"
                    maxLength={4}
                    required
                    className="pl-10 h-12 text-lg tracking-[1em]"
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
                    }}
                  />
                </div>
              </div>

              {error && (
                <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-1">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </form>
          </CardContent>
          <CardFooter>
            <Button
              form="login-form"
              type="submit"
              className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 transition-all"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Verifying...
                </span>
              ) : (
                "Authenticate"
              )}
            </Button>
          </CardFooter>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-8">
          Authorized banking access only. All activities are monitored.
        </p>
      </div>
    </div>
  );
}