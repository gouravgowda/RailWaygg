"use client";

import { useState } from "react";
import { BookingData, PassengerData } from "@/app/page";
import { ArrowLeft, Plus, Trash2, User, Ticket, Train } from "lucide-react";

interface PassengerFormProps {
  booking: BookingData;
  onSubmit: (passengers: PassengerData[]) => void;
  onBack: () => void;
}

export default function PassengerForm({ booking, onSubmit, onBack }: PassengerFormProps) {
  const [passengers, setPassengers] = useState<PassengerData[]>([
    { name: "", age: "", gender: "Male" }
  ]);

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers([...passengers, { name: "", age: "", gender: "Male" }]);
    }
  };

  const removePassenger = (index: number) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter((_, i) => i !== index));
    }
  };

  const updatePassenger = (index: number, field: keyof PassengerData, value: string) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const isValid = passengers.every(p => p.name.trim() && p.age && parseInt(p.age) > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      onSubmit(passengers);
    }
  };

  const cardStyle: React.CSSProperties = {
    background: '#141414',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid #262626',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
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

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: '#a3a3a3',
    marginBottom: '8px'
  };

  return (
    <div style={cardStyle}>
      {/* Step Indicator */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        gap: '12px', 
        marginBottom: '32px' 
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: '#525252',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          fontWeight: '700',
          fontSize: '14px'
        }}>✓</div>
        <div style={{ 
          height: '3px', 
          width: '60px', 
          background: 'linear-gradient(90deg, #525252, #737373)',
          borderRadius: '2px'
        }} />
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #525252, #737373)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          fontWeight: '700',
          fontSize: '14px',
          boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.4)'
        }}>2</div>
        <div style={{ 
          height: '3px', 
          width: '60px', 
          background: '#333333',
          borderRadius: '2px'
        }} />
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: '#262626',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#525252',
          fontWeight: '700',
          fontSize: '14px'
        }}>3</div>
      </div>

      {/* Journey Summary */}
      <div style={{
        background: '#1a1a1a',
        border: '1px solid #333333',
        borderRadius: '14px',
        padding: '18px 22px',
        marginBottom: '28px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #404040, #737373)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Train style={{ width: '22px', height: '22px', color: '#ffffff' }} />
          </div>
          <div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              color: '#ffffff', 
              fontWeight: '600',
              fontSize: '16px'
            }}>
              <span>{booking.from.split(" (")[0]}</span>
              <span style={{ color: '#737373', fontWeight: '700' }}>→</span>
              <span>{booking.to.split(" (")[0]}</span>
            </div>
            <div style={{ fontSize: '14px', color: '#737373', marginTop: '4px' }}>
              {booking.date} • {booking.trainClass} • {booking.quota}
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff', margin: '0 0 6px 0' }}>
          Passenger Details
        </h2>
        <p style={{ fontSize: '14px', color: '#737373', margin: 0 }}>
          Add up to 6 passengers per booking
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {passengers.map((passenger, index) => (
          <div key={index} style={{
            background: '#1a1a1a',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #333333',
            marginBottom: '16px'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #404040, #737373)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <User style={{ width: '18px', height: '18px', color: '#ffffff' }} />
                </div>
                <span style={{ fontSize: '15px', fontWeight: '600', color: '#ffffff' }}>
                  Passenger {index + 1}
                </span>
              </div>
              {passengers.length > 1 && (
                <button
                  type="button"
                  onClick={() => removePassenger(index)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <Trash2 style={{ width: '16px', height: '16px', color: '#ef4444' }} />
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '16px' }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter passenger name"
                  value={passenger.name}
                  onChange={(e) => updatePassenger(index, "name", e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Age</label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  placeholder="Age"
                  value={passenger.age}
                  onChange={(e) => updatePassenger(index, "age", e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Gender</label>
                <select
                  value={passenger.gender}
                  onChange={(e) => updatePassenger(index, "gender", e.target.value)}
                  style={selectStyle}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>
        ))}

        {/* Add Passenger */}
        {passengers.length < 6 && (
          <button
            type="button"
            onClick={addPassenger}
            style={{
              width: '100%',
              height: '56px',
              border: '2px dashed #333333',
              borderRadius: '14px',
              background: 'transparent',
              color: '#737373',
              fontSize: '15px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer',
              marginBottom: '28px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#525252';
              e.currentTarget.style.color = '#a3a3a3';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#333333';
              e.currentTarget.style.color = '#737373';
            }}
          >
            <Plus style={{ width: '20px', height: '20px' }} />
            Add Another Passenger
          </button>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
          <button 
            type="button" 
            onClick={onBack} 
            style={{
              flex: 1,
              height: '56px',
              background: '#1a1a1a',
              border: '1px solid #333333',
              borderRadius: '14px',
              fontSize: '15px',
              fontWeight: '600',
              color: '#a3a3a3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: 'pointer'
            }}
          >
            <ArrowLeft style={{ width: '18px', height: '18px' }} />
            Back
          </button>
          <button 
            type="submit" 
            disabled={!isValid} 
            style={{
              flex: 1,
              height: '56px',
              background: isValid 
                ? 'linear-gradient(135deg, #404040 0%, #525252 50%, #737373 100%)'
                : '#262626',
              border: 'none',
              borderRadius: '14px',
              fontSize: '15px',
              fontWeight: '600',
              color: isValid ? '#ffffff' : '#525252',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              cursor: isValid ? 'pointer' : 'not-allowed',
              boxShadow: isValid ? '0 4px 14px -3px rgba(0, 0, 0, 0.4)' : 'none'
            }}
          >
            <Ticket style={{ width: '18px', height: '18px' }} />
            Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
}
