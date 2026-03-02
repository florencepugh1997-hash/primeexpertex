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

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd verify credentials here
        const name = email.split('@')[0]; // Use the email prefix as a mock name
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
                        <h1 className="text-3xl font-bold text-foreground">Welcome Back</h1>
                        <p className="text-muted-foreground mt-2 text-center">
                            Please enter your details to sign in
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email address</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@company.com"
                                className="h-12 bg-muted/30"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <Label htmlFor="password">Password</Label>
                                <Link href="#" className="text-sm text-primary hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                className="h-12 bg-muted/30"
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-bold transition-transform hover:scale-[1.02]">
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-border text-center">
                        <p className="text-muted-foreground">
                            Don't have an account?{" "}
                            <Link href="/signup" className="text-primary font-bold hover:underline">
                                Sign up free
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>

            <Footer />
        </main>
    );
}
