import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);
  const [email, setEmail] = useState("user@madrastable.com");
  const [password, setPassword] = useState("password123");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    login({
      id: "USR-123",
      fullName: "Guest User",
      email: email,
      phoneNumber: "9876543210"
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-full bg-brand-saffron text-white flex items-center justify-center text-2xl font-bold font-outfit">M</div>
        </Link>
        <h2 className="text-center text-3xl font-outfit font-bold text-brand-charcoal">Sign in to your account</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-brand-charcoal/10">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-brand-charcoal">Email address</label>
              <div className="mt-1">
                <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-charcoal">Password</label>
              <div className="mt-1">
                <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
            </div>

            <Button type="submit" className="w-full">Sign in</Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-brand-gray">Don't have an account? </span>
            <Link to="/register" className="font-semibold text-brand-saffron hover:underline">Sign up</Link>
          </div>
          
          <div className="mt-6 bg-brand-saffron/10 text-brand-charcoal p-4 rounded-xl text-sm font-medium text-center">
            Demo credentials are pre-filled. Just click Sign in!
          </div>
        </div>
      </div>
    </div>
  );
}
