"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Train, Mail, Lock, Eye, EyeOff, Zap } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Demo credentials
  const DEMO_EMAIL = "demo@railease.com";
  const DEMO_PASSWORD = "demo123";

  const handleDemoLogin = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      localStorage.setItem("user", JSON.stringify({ email, name: "Demo User" }));
      router.push("/");
    } else {
      setError("Invalid email or password. Try Demo Login!");
    }
    setLoading(false);
  };

  const cardStyle: React.CSSProperties = {
    background: '#141414',
    borderRadius: '24px',
    padding: '40px',
    border: '1px solid #262626',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
    maxWidth: '420px',
    width: '100%'
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    height: '52px',
    background: '#1a1a1a',
    border: '1px solid #333333',
    borderRadius: '12px',
    padding: '0 16px 0 48px',
    fontSize: '15px',
    color: '#e5e5e5',
    outline: 'none'
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#a3a3a3',
    marginBottom: '8px'
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0f0f0f 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'fixed',
        top: '10%',
        left: '20%',
        width: '400px',
        height: '400px',
        background: 'rgba(82, 82, 82, 0.15)',
        borderRadius: '50%',
        filter: 'blur(100px)',
        zIndex: 0
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        right: '20%',
        width: '500px',
        height: '500px',
        background: 'rgba(115, 115, 115, 0.1)',
        borderRadius: '50%',
        filter: 'blur(100px)',
        zIndex: 0
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', textDecoration: 'none', marginBottom: '32px' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #404040 0%, #737373 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px -4px rgba(0, 0, 0, 0.4)'
          }}>
            <Train style={{ width: '28px', height: '28px', color: '#ffffff' }} />
          </div>
          <span style={{ fontSize: '28px', fontWeight: '700', color: '#ffffff' }}>RailEase</span>
        </Link>

        <div style={cardStyle}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontSize: '26px', fontWeight: '700', color: '#ffffff', marginBottom: '8px' }}>
              Welcome Back
            </h1>
            <p style={{ fontSize: '15px', color: '#a3a3a3' }}>
              Sign in to continue booking
            </p>
          </div>

          {/* Demo Login Button */}
          <button
            type="button"
            onClick={handleDemoLogin}
            style={{
              width: '100%',
              height: '52px',
              background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
              border: '2px solid #fcd34d',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              color: '#92400e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer',
              marginBottom: '24px'
            }}
          >
            <Zap style={{ width: '18px', height: '18px' }} />
            Quick Demo Login
          </button>

          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            marginBottom: '24px' 
          }}>
            <div style={{ flex: 1, height: '1px', background: '#333333' }} />
            <span style={{ fontSize: '13px', color: '#737373' }}>or continue with email</span>
            <div style={{ flex: 1, height: '1px', background: '#333333' }} />
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ 
                  position: 'absolute', 
                  left: '16px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  width: '20px', 
                  height: '20px', 
                  color: '#737373' 
                }} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={inputStyle}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock style={{ 
                  position: 'absolute', 
                  left: '16px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  width: '20px', 
                  height: '20px', 
                  color: '#737373' 
                }} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ ...inputStyle, paddingRight: '48px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  {showPassword ? (
                    <EyeOff style={{ width: '20px', height: '20px', color: '#94a3b8' }} />
                  ) : (
                    <Eye style={{ width: '20px', height: '20px', color: '#737373' }} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '10px',
                padding: '12px 16px',
                marginBottom: '20px',
                color: '#dc2626',
                fontSize: '14px'
              }}>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                height: '52px',
                background: loading 
                  ? '#525252' 
                  : 'linear-gradient(135deg, #404040 0%, #525252 50%, #737373 100%)',
                border: 'none',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '600',
                color: '#ffffff',
                cursor: loading ? 'not-allowed' : 'pointer',
                boxShadow: loading ? 'none' : '0 4px 14px -3px rgba(0, 0, 0, 0.4)'
              }}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div style={{
            marginTop: '24px',
            padding: '16px',
            background: '#1a1a1a',
            border: '1px solid #333333',
            borderRadius: '12px',
            fontSize: '13px',
            color: '#a3a3a3'
          }}>
            <strong>Demo Credentials:</strong><br />
            Email: demo@railease.com<br />
            Password: demo123
          </div>
        </div>

        <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#a3a3a3' }}>
          Don&apos;t have an account?{" "}
          <Link href="/" style={{ color: '#e5e5e5', fontWeight: '600', textDecoration: 'none' }}>
            Continue as Guest
          </Link>
        </p>
      </div>
    </div>
  );
}
