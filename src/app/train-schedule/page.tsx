"use client";

import { useState } from "react";
import Link from "next/link";
import { Train, Search, ArrowLeft, Clock } from "lucide-react";

const SAMPLE_TRAINS = [
  { number: "12301", name: "Rajdhani Express", from: "New Delhi", to: "Howrah", departure: "16:55", arrival: "09:55+1" },
  { number: "12951", name: "Mumbai Rajdhani", from: "New Delhi", to: "Mumbai Central", departure: "16:35", arrival: "08:35+1" },
  { number: "12259", name: "Duronto Express", from: "New Delhi", to: "Secunderabad", departure: "20:10", arrival: "14:30+1" },
  { number: "12002", name: "Shatabdi Express", from: "New Delhi", to: "Bhopal", departure: "06:15", arrival: "14:00" },
];

export default function TrainSchedulePage() {
  const [trainNumber, setTrainNumber] = useState("");
  const [results, setResults] = useState<typeof SAMPLE_TRAINS>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    if (trainNumber) {
      setResults(SAMPLE_TRAINS.filter(t => t.number.includes(trainNumber) || t.name.toLowerCase().includes(trainNumber.toLowerCase())));
    } else {
      setResults(SAMPLE_TRAINS);
    }
  };

  const cardStyle: React.CSSProperties = {
    background: '#141414',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid #262626',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
    maxWidth: '700px',
    margin: '0 auto'
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0f0f0f 100%)',
      padding: '24px'
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto 24px' }}>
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
            <Clock style={{ width: '24px', height: '24px', color: '#ffffff' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', margin: 0 }}>Train Schedule</h1>
            <p style={{ fontSize: '14px', color: '#737373', margin: 0 }}>Search train timings and routes</p>
          </div>
        </div>

        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <input
            type="text"
            placeholder="Enter train number or name"
            value={trainNumber}
            onChange={(e) => setTrainNumber(e.target.value)}
            style={{
              flex: 1,
              height: '52px',
              background: '#1a1a1a',
              border: '1px solid #333333',
              borderRadius: '12px',
              padding: '0 16px',
              fontSize: '15px',
              color: '#e5e5e5',
              outline: 'none'
            }}
          />
          <button
            type="submit"
            style={{
              height: '52px',
              padding: '0 24px',
              background: 'linear-gradient(135deg, #404040, #737373)',
              border: 'none',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: '600',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 14px -3px rgba(0, 0, 0, 0.4)'
            }}
          >
            <Search style={{ width: '18px', height: '18px' }} />
            Search
          </button>
        </form>

        {searched && (
          <div>
            {results.length > 0 ? (
              results.map((train, i) => (
                <div key={i} style={{
                  padding: '20px',
                  background: '#1a1a1a',
                  border: '1px solid #333333',
                  borderRadius: '14px',
                  marginBottom: '12px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div>
                      <p style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff', margin: 0 }}>{train.name}</p>
                      <p style={{ fontSize: '13px', color: '#737373', margin: '4px 0 0' }}>#{train.number}</p>
                    </div>
                    <div style={{
                      padding: '6px 12px',
                      background: 'rgba(82, 82, 82, 0.2)',
                      border: '1px solid #404040',
                      borderRadius: '8px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: '#a3a3a3'
                    }}>
                      Daily
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div>
                      <p style={{ fontSize: '18px', fontWeight: '700', color: '#ffffff', margin: 0 }}>{train.departure}</p>
                      <p style={{ fontSize: '13px', color: '#737373', margin: '2px 0 0' }}>{train.from}</p>
                    </div>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ flex: 1, height: '2px', background: '#333333' }} />
                      <Train style={{ width: '20px', height: '20px', color: '#737373' }} />
                      <div style={{ flex: 1, height: '2px', background: '#333333' }} />
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '18px', fontWeight: '700', color: '#ffffff', margin: 0 }}>{train.arrival}</p>
                      <p style={{ fontSize: '13px', color: '#737373', margin: '2px 0 0' }}>{train.to}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#a3a3a3' }}>
                No trains found matching your search.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
