"use client";
import { z } from "zod";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Form } from "./ui/form";
import { useRouter, useSearchParams } from "next/navigation";
import { Aperture, Eye, EyeOff } from "lucide-react";
import { useSigninMutation, useSignupMutation } from "@/store/api";
import { useAuthStore } from "@/store/auth-store";
import { getErrorMessage, safeNext } from "@/lib/utils";
import { toast } from "sonner";


const authSchema = (signup: boolean) => 
    z.object({
      firstName: z.string(),
      lastName: z.string(),
      email: z.email("Enter a valid email."),
      password: signup ? z.string().min(8, "At least 8 characters.") : z.string().min(1, "Enter your password"),
    });

type AuthValues = z.infer<ReturnType<typeof authSchema>>;

const field = 
    "w-full rounded-xl border border-stone-700 bg-stone-800 px-4 py-3 text-stone-100 placeholder:text-stone-500 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30";



export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const signupMode = mode === "signup";
  const router = useRouter();
  const params =  useSearchParams();
  const { user, token, hydrated, setSession } = useAuthStore();
  const [signin, { isLoading: signingIn }] = useSigninMutation();
  const [signup, { isLoading:  signingUp }] = useSignupMutation();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loading = signingIn || signingUp;

  useEffect(() => {
    if (hydrated && token && user) 
        router.replace(safeNext(params.get("next")) ?? (user.role === "ADMIN" ? "/admin" : "/"));
  }, [hydrated, token, user, params, router]);

  async function onSubmit({ email, password, firstName, lastName, }: AuthValues) {
  //   e.preventDefault();
     setError(null);
    //  const f = new FormData(e.currentTarget);
    //  const email = String(f.get("email"));
    //  const password = String(f.get("password"));
     setError(null);
     try {
       const res = signupMode
         ? await signup({
            email,
            password,
            firstName: firstName || undefined,
            lastName: lastName || undefined,
         }).unwrap()
        : await signin({ email, password }).unwrap();
        setSession(res.accessToken, res.user);
        toast.success(
            signupMode 
             ? `Account created. Welcome ${res.user.firstName ?? "photographer"}!`
             : "Signed in successfully",
        );
        router.replace(safeNext(params.get("next")) ?? (res.user.role === "ADMIN" ? "/admin" : "/"));
     } catch (err) {
       const message = getErrorMessage(err);
       setError(message);
       toast.error(message);
     }
  }


  return (
    <div className="w-full max-w-md rounded-3xl bg-stone-900 p-8 shadow-2xl ring-1 ring-white/10">
     <Link href="/" className="mx-auto flex w-fit items-center gap-2.5 text-stone-100">
       <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-600/15 ring-1 ring-orange-500/30">
        <Aperture className="h-5 w-5 text-orange-500" strokeWidth={1.75} />
       </span>
       <span className="text-lg font-bold tracking-[0.25em]">LUMEN</span>
     </Link>

    <h1 className="mt-6 text-center font-serif text-2xl text-stone-100">
     {signupMode ? "Create your account" : "Welcome back"}
    </h1>
    <p className="mt-1 text-center text-sm text-stone-400">
     {signupMode ? "Track orders and check out faster." : "Sign in to continue."}
    </p>

  <Form
  schema={authSchema(signupMode)}
  defaultValues={{ firstName: "", lastName: "", email: "", password: "" }}
  onSubmit={onSubmit}
  className="mt-8 space-y-4"
>
  {({ register, formState: { errors } }) => (
    <>
      {signupMode && (
        <div className="grid grid-cols-2 gap-3">
          <Input {...register("firstName")} placeholder="First name" autoComplete="given-name" className={field} />
          <Input {...register("lastName")} placeholder="Last name" autoComplete="family-name" className={field} />
        </div>
      )}
      <Input {...register("email")} type="email" placeholder="you@example.com" autoComplete="email" className={field} />
      {errors.email && <p className="text-xs text-red-400">{errors.email.message}</p>}
      <div className="relative">
        <Input
          {...register("password")}
          type={showPassword ? "text" : "password"}
          placeholder={signupMode ? "Password (min 8 characters)" : "Password"}
          autoComplete={signupMode ? "new-password" : "current-password"}
          className={`${field} pr-12`}
        />
        <Button
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300"
        >
          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </Button>
      </div>
      {errors.password && <p className="text-xs text-red-400">{errors.password.message}</p>}
      {error && (
        <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400 ring-1 ring-red-500/30">{error}</p>
      )}
      <Button type="submit" variant="primary" loading={loading}>
        {signupMode ? "Create account" : "Sign in"}
      </Button>
    </>
  )}
</Form>

    <p className="mt-6 text-center text-sm text-stone-400">
      {signupMode ? "Already have an account?" : "New to Lumen?"}{" "}
      <Link href={signupMode ? "/login" : "/signup"} className="font-semibold text-orange-400 hover:text-orange-300">
       {signupMode ? "Sign in" : "Create one"}
      </Link>
    </p>
    </div>
  );
}