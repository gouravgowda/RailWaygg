"use client";

import { useState } from "react";
import Link from "next/link";
import { Train, Search, ArrowLeft } from "lucide-react";

export default function PNRStatusPage() {
  const [pnr, setPnr] = useState("");
  const [result, setResult] = useState<null | { status: string; journey: string }>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pnr.length < 10) return;
    
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setResult({
      status: Math.random() > 0.5 ? "Confirmed" : "Waiting List",
      journey: "New Delhi → Mumbai Central"
    });
    setLoading(false);
  };

  const cardStyle: React.CSSProperties = {
    background: '#141414',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid #262626',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
    maxWidth: '500px',
    margin: '0 auto'
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0f0f0f 100%)',
      padding: '24px'
    }}>
      {/* Header */}
      <div style={{ maxWidth: '500px', margin: '0 auto 24px' }}>
        <Link href="/" style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '8px', 
          color: '#a3a3a3', 
          textDecoration: 'none',
          fontSize: '14px',
          marginBottom: '16px'
        }}>
          <ArrowLeft style={{ width: '16px', height: '16px' }} />
          Back to Home
        </Link>
      </div>

      <div style={cardStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #404040, #737373)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Search style={{ width: '24px', height: '24px', color: '#ffffff' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', margin: 0 }}>PNR Status</h1>
            <p style={{ fontSize: '14px', color: '#737373', margin: 0 }}>Check your booking status</p>
          </div>
        </div>

        <form onSubmit={handleCheck}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#a3a3a3', marginBottom: '8px' }}>
              PNR Number
            </label>
            <input
              type="text"
              placeholder="Enter 10-digit PNR"
              value={pnr}
              onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
              style={{
                width: '100%',
                height: '52px',
                background: '#1a1a1a',
                border: '1px solid #333333',
                borderRadius: '12px',
                padding: '0 16px',
                fontSize: '18px',
                fontFamily: 'monospace',
                color: '#e5e5e5',
                outline: 'none',
                letterSpacing: '2px'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={pnr.length < 10 || loading}
            style={{
              width: '100%',
              height: '52px',
              background: pnr.length >= 10 && !loading
                ? 'linear-gradient(135deg, #404040, #525252, #737373)'
                : '#262626',
              border: 'none',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              color: pnr.length >= 10 ? '#ffffff' : '#525252',
              cursor: pnr.length >= 10 && !loading ? 'pointer' : 'not-allowed',
              boxShadow: pnr.length >= 10 ? '0 4px 14px -3px rgba(0, 0, 0, 0.4)' : 'none'
            }}
          >
            {loading ? "Checking..." : "Check Status"}
          </button>
        </form>

        {result && (
          <div style={{
            marginTop: '24px',
            padding: '20px',
            background: result.status === "Confirmed" 
              ? 'rgba(34, 197, 94, 0.1)'
              : 'rgba(234, 179, 8, 0.1)',
            border: `1px solid ${result.status === "Confirmed" ? 'rgba(34, 197, 94, 0.3)' : 'rgba(234, 179, 8, 0.3)'}`,
            borderRadius: '14px'
          }}>
            <p style={{ 
              fontSize: '18px', 
              fontWeight: '700', 
              color: result.status === "Confirmed" ? '#22c55e' : '#eab308',
              margin: '0 0 8px 0'
            }}>
              {result.status}
            </p>
            <p style={{ fontSize: '14px', color: '#a3a3a3', margin: 0 }}>{result.journey}</p>
          </div>
        )}
      </div>
    </div>
  );
}
