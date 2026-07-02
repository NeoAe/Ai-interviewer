"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { KeyRound, Mail, User, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { signUpAction, getGoogleOAuthUrl } from "@/features/auth/actions";

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFields = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [successMsg, setSuccessMsg] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFields) => {
    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const result = await signUpAction(data);
      if (result?.error) {
        setErrorMsg(result.error);
      } else if (result?.success) {
        setSuccessMsg(result.message ?? "Check email to verify your registration.");
        reset();
      }
    } catch {
      setErrorMsg("An unexpected registration error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const result = await getGoogleOAuthUrl();
      if (result?.error) {
        setErrorMsg(result.error);
        setIsGoogleLoading(false);
      } else if (result?.url) {
        window.location.href = result.url;
      }
    } catch {
      setErrorMsg("Google OAuth initialization failed.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <Card className="border-border/50 bg-card border shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="font-heading text-2xl font-bold tracking-tight">
          Create account
        </CardTitle>
        <CardDescription className="text-muted-foreground text-xs">
          Enter your details below to set up your AI preparation space
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="space-y-4">
          {/* Error Message */}
          {errorMsg && (
            <div className="bg-destructive/10 border-destructive/20 text-destructive flex items-center space-x-2 rounded-lg border p-3 text-xs">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Success Message */}
          {successMsg && (
            <div className="flex items-center space-x-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="h-4 w-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Name field */}
          <div className="space-y-1.5">
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <User className="text-muted-foreground absolute left-3 top-3 h-4 w-4" />
              <Input
                id="name"
                placeholder="John Doe"
                className="pl-9"
                disabled={isLoading || isGoogleLoading || !!successMsg}
                {...register("name")}
              />
            </div>
            {errors.name && (
              <p className="text-destructive text-[11px] font-medium">{errors.name.message}</p>
            )}
          </div>

          {/* Email field */}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="text-muted-foreground absolute left-3 top-3 h-4 w-4" />
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                className="pl-9"
                disabled={isLoading || isGoogleLoading || !!successMsg}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="text-destructive text-[11px] font-medium">{errors.email.message}</p>
            )}
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <KeyRound className="text-muted-foreground absolute left-3 top-3 h-4 w-4" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="pl-9"
                disabled={isLoading || isGoogleLoading || !!successMsg}
                {...register("password")}
              />
            </div>
            {errors.password && (
              <p className="text-destructive text-[11px] font-medium">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password field */}
          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <KeyRound className="text-muted-foreground absolute left-3 top-3 h-4 w-4" />
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                className="pl-9"
                disabled={isLoading || isGoogleLoading || !!successMsg}
                {...register("confirmPassword")}
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-destructive text-[11px] font-medium">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-4 pt-2">
          <Button
            type="submit"
            className="shadow-primary/10 w-full shadow-lg"
            disabled={isLoading || isGoogleLoading || !!successMsg}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Account...
              </>
            ) : (
              "Get Started"
            )}
          </Button>

          {/* Social Separator */}
          <div className="relative my-2 w-full">
            <div className="absolute inset-0 flex items-center">
              <span className="border-border/60 w-full border-t" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-card text-muted-foreground px-2 font-semibold tracking-wider">
                Or continue with
              </span>
            </div>
          </div>

          {/* Google signup button */}
          <Button
            type="button"
            variant="outline"
            className="hover:bg-accent w-full cursor-pointer"
            onClick={handleGoogleLogin}
            disabled={isLoading || isGoogleLoading || !!successMsg}
          >
            {isGoogleLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <svg
                className="mr-2 h-4 w-4"
                aria-hidden="true"
                focusable="false"
                data-prefix="fab"
                data-icon="google"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 488 512"
              >
                <path
                  fill="currentColor"
                  d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"
                ></path>
              </svg>
            )}
            Google
          </Button>

          <div className="text-muted-foreground w-full text-center text-xs">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}
