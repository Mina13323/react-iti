import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import useAuthStore from "../store/useAuthStore";
import { useLanguage } from "../context/LanguageContext";

const loginSchema = z.object({
  email: z.string().email("Invalid email address").nonempty("Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters").nonempty("Password is required"),
});

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { language } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data) => {
    console.log("Validated Form Data:", data);
    // Simulate API Login
    const fakeToken = "fake-jwt-token-123";
    login(fakeToken);
    navigate("/");
  };

  const t = {
    title: language === 'en' ? 'Login' : 'تسجيل الدخول',
    email: language === 'en' ? 'Email' : 'البريد الإلكتروني',
    password: language === 'en' ? 'Password' : 'كلمة المرور',
    submit: language === 'en' ? 'Sign In' : 'دخول',
  };

  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-center mb-6">{t.title}</h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.email}</label>
              <input
                {...register("email")}
                type="email"
                className={`w-full px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.email ? "border-destructive" : "border-input"
                }`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">{t.password}</label>
              <input
                {...register("password")}
                type="password"
                className={`w-full px-3 py-2 border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.password ? "border-destructive" : "border-input"
                }`}
                placeholder="••••••••"
              />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full">
              {t.submit}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
