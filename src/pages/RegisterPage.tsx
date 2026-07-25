import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      id: `USR-${Date.now()}`,
      fullName,
      email,
      phoneNumber: ""
    });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center mb-6">
          <div className="w-12 h-12 rounded-full bg-brand-saffron text-white flex items-center justify-center text-2xl font-bold font-outfit">M</div>
        </Link>
        <h2 className="text-center text-3xl font-outfit font-bold text-brand-charcoal">Create an account</h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-brand-charcoal/10">
          <form className="space-y-6" onSubmit={handleRegister}>
            <div>
              <label className="block text-sm font-medium text-brand-charcoal">Full Name</label>
              <div className="mt-1">
                <Input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-charcoal">Email address</label>
              <div className="mt-1">
                <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-charcoal">Password</label>
              <div className="mt-1">
                <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
              </div>
            </div>

            <Button type="submit" className="w-full">Sign up</Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-brand-gray">Already have an account? </span>
            <Link to="/login" className="font-semibold text-brand-saffron hover:underline">Sign in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
