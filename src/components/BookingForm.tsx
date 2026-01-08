"use client";

import { useState } from "react";
import { BookingData } from "@/app/page";
import { Search, ArrowRight, MapPin, Calendar } from "lucide-react";

interface BookingFormProps {
  onSubmit: (data: BookingData) => void;
}

const STATIONS = [
  "New Delhi (NDLS)",
  "Mumbai Central (BCT)",
  "Bengaluru City (SBC)",
  "Chennai Central (MAS)",
  "Howrah Junction (HWH)",
  "Hyderabad (HYB)",
  "Ahmedabad (ADI)",
  "Pune Junction (PUNE)",
  "Jaipur (JP)",
  "Lucknow (LKO)",
  "Kolkata (KOAA)",
  "Patna (PNBE)",
];

const CLASSES = [
  "Sleeper (SL)",
  "AC 3 Tier (3A)",
  "AC 2 Tier (2A)",
  "AC First Class (1A)",
  "Second Sitting (2S)",
];

const QUOTAS = ["General", "Tatkal", "Ladies", "Senior Citizen", "Handicapped"];

export default function BookingForm({ onSubmit }: BookingFormProps) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [trainClass, setTrainClass] = useState(CLASSES[0]);
  const [quota, setQuota] = useState(QUOTAS[0]);

  const today = new Date().toISOString().split("T")[0];
  const isValid = from && to && date && from !== to;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    onSubmit({ from, to, date, trainClass, quota });
  };

  const cardStyle: React.CSSProperties = {
    background: '#141414',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid #262626',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 10px 15px -3px rgba(0, 0, 0, 0.2)',
    maxWidth: '700px',
    margin: '0 auto'
  };

  const labelStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    fontWeight: '600',
    color: '#a3a3a3',
    marginBottom: '8px'
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    height: '52px',
    background: '#1a1a1a',
    border: '1px solid #333333',
    borderRadius: '12px',
    padding: '0 16px',
    fontSize: '15px',
    color: '#e5e5e5',
    outline: 'none'
  };

  const selectStyle: React.CSSProperties = {
    ...inputStyle,
    appearance: 'none' as const,
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23737373' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 16px center',
    paddingRight: '44px',
    cursor: 'pointer'
  };

  const buttonStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    width: '100%',
    height: '56px',
    background: isValid 
      ? 'linear-gradient(135deg, #404040 0%, #525252 50%, #737373 100%)'
      : '#262626',
    border: 'none',
    borderRadius: '14px',
    fontSize: '16px',
    fontWeight: '600',
    color: isValid ? '#ffffff' : '#525252',
    cursor: isValid ? 'pointer' : 'not-allowed',
    boxShadow: isValid ? '0 4px 14px -3px rgba(0, 0, 0, 0.4)' : 'none',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={cardStyle}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, #404040 0%, #737373 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.4)'
        }}>
          <Search style={{ width: '24px', height: '24px', color: '#ffffff' }} />
        </div>
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', margin: 0 }}>Search Trains</h2>
          <p style={{ fontSize: '14px', color: '#737373', margin: 0 }}>Find and book your perfect journey</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* From / To */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
          <div>
            <label style={labelStyle}>
              <MapPin style={{ width: '16px', height: '16px', color: '#737373' }} />
              From Station
            </label>
            <select value={from} onChange={(e) => setFrom(e.target.value)} style={selectStyle}>
              <option value="">Select origin</option>
              {STATIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          
          <div>
            <label style={labelStyle}>
              <MapPin style={{ width: '16px', height: '16px', color: '#a3a3a3' }} />
              To Station
            </label>
            <select value={to} onChange={(e) => setTo(e.target.value)} style={selectStyle}>
              <option value="">Select destination</option>
              {STATIONS.filter((s) => s !== from).map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* Date */}
        <div style={{ marginBottom: '20px' }}>
          <label style={labelStyle}>
            <Calendar style={{ width: '16px', height: '16px', color: '#737373' }} />
            Journey Date
          </label>
          <input
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ ...inputStyle, colorScheme: 'dark' }}
          />
        </div>

        {/* Class / Quota */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          <div>
            <label style={labelStyle}>Travel Class</label>
            <select value={trainClass} onChange={(e) => setTrainClass(e.target.value)} style={selectStyle}>
              {CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          
          <div>
            <label style={labelStyle}>Quota</label>
            <select value={quota} onChange={(e) => setQuota(e.target.value)} style={selectStyle}>
              {QUOTAS.map((q) => <option key={q} value={q}>{q}</option>)}
            </select>
          </div>
        </div>

        {/* Error for same station */}
        {from && to && from === to && (
          <div style={{
            background: 'rgba(234, 179, 8, 0.1)',
            border: '1px solid rgba(234, 179, 8, 0.3)',
            borderRadius: '12px',
            padding: '14px 18px',
            marginBottom: '20px',
            color: '#eab308',
            fontSize: '14px'
          }}>
            ⚠️ Origin and destination cannot be the same
          </div>
        )}

        {/* Submit */}
        <button type="submit" disabled={!isValid} style={buttonStyle}>
          <Search style={{ width: '20px', height: '20px' }} />
          Search Available Trains
          <ArrowRight style={{ width: '20px', height: '20px' }} />
        </button>
      </form>
    </div>
  );
}
