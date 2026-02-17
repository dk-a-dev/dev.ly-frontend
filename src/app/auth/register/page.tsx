'use client';

import { useForm } from 'react-hook-form';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/authService';
import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const response = await authService.register(data);
      toast.success('Registration successful! Logging in...');
      login(response.data.token, response.data.user);
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 h-screen w-full bg-theme-background overflow-hidden">
      {/* Left Side - Animated Branding */}
      <div className="relative hidden lg:flex items-center justify-center bg-theme-bubble1/10 overflow-hidden">
        {/* Animated Blobs (Different colors for variety) */}
        <div className="absolute top-0 -left-4 w-96 h-96 bg-[var(--theme-primary)] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-[var(--theme-accent)] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 w-96 h-96 bg-[var(--theme-secondary)] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center p-12 backdrop-blur-sm">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl shadow-xl mb-6 border border-white/20">
                <Sparkles size={64} className="text-theme-accent" />
            </div>
            <h1 className="text-5xl font-extrabold text-theme-foreground mb-4">
                Join the Community
            </h1>
            <p className="text-xl text-theme-secondary max-w-md">
                Start sharing smarter links today. Create your free account and unlock powerful insights instantly.
            </p>
        </div>
      </div>

       {/* Right Side - Form */}
       <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-8 bg-theme-background animate-fade-in relative z-20">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="lg:hidden flex justify-center mb-6">
             <Sparkles size={48} className="text-theme-accent" />
          </div>
          <h2 className="text-center text-3xl font-bold tracking-tight text-theme-foreground">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-theme-secondary">
            Or{' '}
            <Link href="/auth/login" className="font-medium text-theme-primary hover:text-theme-accent transition-colors">
              sign in to existing account
            </Link>
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-theme-background py-8 px-4 sm:rounded-xl sm:px-10 border border-theme-bubble2 shadow-sm">
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <label className="block text-sm font-medium leading-6 text-theme-foreground mb-1.5">Username</label>
                <div className="relative">
                    <input
                        {...register('username', { required: 'Username is required' })}
                        type="text"
                        className="block w-full rounded-xl border-0 py-3 text-theme-foreground bg-theme-bubble1 ring-1 ring-inset ring-theme-bubble3 placeholder:text-theme-secondary focus:ring-2 focus:ring-inset focus:ring-theme-primary sm:text-sm sm:leading-6 px-4 shadow-sm outline-none transition-all"
                        placeholder="johndoe"
                    />
                </div>
                {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message as string}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium leading-6 text-theme-foreground mb-1.5">Email address</label>
                 <div className="relative">
                    <input
                        {...register('email', { required: 'Email is required' })}
                        type="email"
                        className="block w-full rounded-xl border-0 py-3 text-theme-foreground bg-theme-bubble1 ring-1 ring-inset ring-theme-bubble3 placeholder:text-theme-secondary focus:ring-2 focus:ring-inset focus:ring-theme-primary sm:text-sm sm:leading-6 px-4 shadow-sm outline-none transition-all"
                         placeholder="you@example.com"
                    />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message as string}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium leading-6 text-theme-foreground mb-1.5">Password</label>
                <div className="relative">
                    <input
                        {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 chars' } })}
                        type={showPassword ? "text" : "password"}
                        className="block w-full rounded-xl border-0 py-3 text-theme-foreground bg-theme-bubble1 ring-1 ring-inset ring-theme-bubble3 placeholder:text-theme-secondary focus:ring-2 focus:ring-inset focus:ring-theme-primary sm:text-sm sm:leading-6 pl-4 pr-10 shadow-sm outline-none transition-all"
                         placeholder="••••••••"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-theme-secondary hover:text-theme-foreground transition-colors outline-none"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message as string}</p>}
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full justify-center rounded-xl bg-theme-primary px-3 py-3 text-sm font-semibold text-white shadow-sm hover:bg-theme-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-theme-primary disabled:opacity-50 transition-all active:scale-[0.98] mt-2"
                >
                  {loading ? 'Creating account...' : 'Sign up'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
