"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Train, Menu, User, LogOut, X } from "lucide-react";

interface UserData {
  email: string;
  name: string;
}

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setShowMenu(false);
    router.push("/");
  };

  return (
    <nav style={{
      height: '72px',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    }}>
      {/* Logo */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #404040 0%, #737373 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.5)'
        }}>
          <Train style={{ width: '24px', height: '24px', color: '#ffffff' }} />
        </div>
        <div>
          <span style={{ fontSize: '20px', fontWeight: '700', color: '#ffffff' }}>RailEase</span>
          <span style={{ display: 'block', fontSize: '11px', color: '#a3a3a3' }}>Indian Railways Booking</span>
        </div>
      </Link>

      {/* Desktop Navigation */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <Link 
          href="/pnr-status" 
          style={{ fontSize: '14px', fontWeight: '500', color: '#a3a3a3', textDecoration: 'none' }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#a3a3a3'}
        >
          PNR Status
        </Link>
        <Link 
          href="/train-schedule" 
          style={{ fontSize: '14px', fontWeight: '500', color: '#a3a3a3', textDecoration: 'none' }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#a3a3a3'}
        >
          Train Schedule
        </Link>
        <Link 
          href="/my-bookings" 
          style={{ fontSize: '14px', fontWeight: '500', color: '#a3a3a3', textDecoration: 'none' }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#a3a3a3'}
        >
          My Bookings
        </Link>
      </div>

      {/* Auth Buttons / User Menu */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {user ? (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                height: '44px',
                padding: '0 16px',
                background: '#1a1a1a',
                border: '1px solid #333333',
                borderRadius: '12px',
                cursor: 'pointer'
              }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #525252, #737373)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <User style={{ width: '14px', height: '14px', color: '#ffffff' }} />
              </div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#e5e5e5' }}>{user.name}</span>
            </button>
            
            {showMenu && (
              <div style={{
                position: 'absolute',
                top: '54px',
                right: 0,
                width: '200px',
                background: '#1a1a1a',
                borderRadius: '12px',
                border: '1px solid #333333',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)',
                padding: '8px',
                zIndex: 100
              }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid #333333' }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff', margin: 0 }}>{user.name}</p>
                  <p style={{ fontSize: '12px', color: '#a3a3a3', margin: '4px 0 0' }}>{user.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    background: 'none',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    color: '#ef4444',
                    cursor: 'pointer',
                    marginTop: '4px'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                >
                  <LogOut style={{ width: '16px', height: '16px' }} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link href="/login">
              <button style={{
                height: '40px',
                padding: '0 20px',
                background: 'transparent',
                border: '1px solid #404040',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#e5e5e5',
                cursor: 'pointer'
              }}>
                Login
              </button>
            </Link>
            <Link href="/login">
              <button style={{
                height: '40px',
                padding: '0 20px',
                background: 'linear-gradient(135deg, #525252 0%, #737373 100%)',
                border: 'none',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#ffffff',
                cursor: 'pointer',
                boxShadow: '0 2px 8px -2px rgba(0, 0, 0, 0.5)'
              }}>
                Sign Up
              </button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
