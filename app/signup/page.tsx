"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
    const [name, setName] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.setItem('px_user', JSON.stringify({ name }));
        router.push('/');
    };

    return (
        <main className="min-h-screen font-poppins">
            <Navigation />

            <div className="pt-32 pb-20 px-4 flex items-center justify-center min-h-[calc(100vh-200px)]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md bg-card p-8 rounded-2xl border border-border shadow-xl"
                >
                    <div className="flex flex-col items-center mb-8">
                        <Link href="/" className="flex items-center gap-3 mb-6">
                            <div className="relative w-12 h-12">
                                <Image
                                    src="/logo.png"
                                    alt="PrimeExpertex Logo"
                                    fill
                                    style={{ objectFit: 'contain' }}
                                />
                            </div>
                            <div className="font-bold text-2xl tracking-tight leading-none flex items-baseline">
                                <span className="text-[#FF0000] flex">
                                    Pr
                                    <span className="relative inline-flex items-baseline">
                                        i
                                        <span className="absolute top-[12%] left-1/2 -translate-x-[45%] w-[0.25em] h-[0.25em] bg-[#FFD700] rounded-full"></span>
                                    </span>
                                    me
                                </span>
                                <span className="text-[#FFD700]">Expertex</span>
                            </div>
                        </Link>
                        <h1 className="text-3xl font-bold text-foreground text-center">Create an Account</h1>
                        <p className="text-muted-foreground mt-2 text-center">
                            Start shipping faster and better today
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                className="h-12 bg-muted/30"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email address</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@company.com"
                                className="h-12 bg-muted/30"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Create a strong password"
                                className="h-12 bg-muted/30"
                                required
                            />
                        </div>
                        <div className="text-xs text-muted-foreground leading-relaxed">
                            By signing up, you agree to our{" "}
                            <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and{" "}
                            <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>.
                        </div>
                        <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-bold transition-transform hover:scale-[1.02]">
                            Create Account
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-border text-center">
                        <p className="text-muted-foreground">
                            Already have an account?{" "}
                            <Link href="/login" className="text-primary font-bold hover:underline">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
