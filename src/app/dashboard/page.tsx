'use client';

import { useEffect, useState } from 'react';
import { getSessionAccount, logoutAction } from '../actions/auth';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { LogOut, User, Wallet, History, Settings, Bell, ShieldCheck } from 'lucide-react';
import { Account } from '@/lib/db';

export default function DashboardPage() {
  const [account, setAccount] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await getSessionAccount();
      if (!data) {
        window.location.href = '/';
        return;
      }
      setAccount(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading || !account) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-headline hidden sm:inline-block">ATM SecureNet</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5 text-muted-foreground" />
            </Button>
            <form action={logoutAction}>
              <Button variant="outline" size="sm" className="gap-2">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Welcome Card */}
            <Card className="bg-primary text-primary-foreground overflow-hidden border-none shadow-lg">
              <div className="p-8 relative">
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold font-headline">Welcome back, {account.fullName}</h2>
                  <p className="mt-2 text-primary-foreground/80">Account active and secured via OTP.</p>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                      <p className="text-sm text-primary-foreground/60">Current Balance</p>
                      <p className="text-3xl font-bold mt-1">${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                    </div>
                    <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                      <p className="text-sm text-primary-foreground/60">Card Number</p>
                      <p className="text-lg font-mono mt-1">•••• •••• •••• {account.cardNumber.slice(-4)}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Wallet className="w-48 h-48" />
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: Wallet, label: 'Withdraw', color: 'bg-blue-500' },
                { icon: History, label: 'History', color: 'bg-purple-500' },
                { icon: User, label: 'Profile', color: 'bg-orange-500' },
                { icon: Settings, label: 'Security', color: 'bg-green-500' },
              ].map((action, i) => (
                <button
                  key={i}
                  className="flex flex-col items-center justify-center p-6 bg-card border border-border/50 rounded-2xl hover:bg-accent/5 transition-colors group"
                >
                  <div className={`${action.color} p-3 rounded-xl mb-3 text-white shadow-md group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <span className="font-medium text-sm">{action.label}</span>
                </button>
              ))}
            </div>

            {/* Transactions Mock */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-xl font-bold">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: 'ATM Withdrawal', date: 'Today, 10:24 AM', amount: '-$200.00', status: 'Completed' },
                    { title: 'Grocery Store', date: 'Yesterday, 6:15 PM', amount: '-$54.20', status: 'Completed' },
                    { title: 'Online Transfer', date: 'Feb 24, 2025', amount: '+$1,200.00', status: 'Pending' },
                  ].map((tx, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-background rounded-lg border border-border/50">
                          <History className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-semibold">{tx.title}</p>
                          <p className="text-xs text-muted-foreground">{tx.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${tx.amount.startsWith('+') ? 'text-green-500' : 'text-foreground'}`}>{tx.amount}</p>
                        <p className="text-xs text-muted-foreground">{tx.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Account Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                    <span className="text-sm font-medium">System Status</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Optimal</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Security Rating</span>
                    <span className="font-semibold">98%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[98%]" />
                  </div>
                </div>
                <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                  <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Security Tip</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Always check the ATM card reader for skimmers and never share your PIN or OTP with anyone.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center p-8 relative">
                <ShieldCheck className="w-24 h-24 text-primary/30 absolute opacity-20" />
                <div className="text-center relative z-10">
                  <h4 className="font-bold">Upgrade to Premium</h4>
                  <p className="text-xs text-muted-foreground mt-1">Get enhanced theft protection and 2% cashback.</p>
                  <Button size="sm" className="mt-4 bg-primary hover:bg-primary/90 text-xs px-6">Learn More</Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-border/50 py-12 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-muted-foreground">© 2025 ATM SecureNet. Federal Deposit Insurance Corporation (FDIC) insured.</p>
          <div className="mt-4 flex justify-center gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}