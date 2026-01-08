"use client";

import Link from "next/link";
import { ArrowLeft, Ticket, Calendar, MapPin } from "lucide-react";

const SAMPLE_BOOKINGS = [
  {
    pnr: "8451293847",
    ticketNumber: "TKT8X7K2M",
    from: "New Delhi (NDLS)",
    to: "Mumbai Central (BCT)",
    date: "2026-01-20",
    status: "Confirmed",
    passengers: 2
  },
  {
    pnr: "7362849156",
    ticketNumber: "TKTM3N5P9",
    from: "Bengaluru City (SBC)",
    to: "Chennai Central (MAS)",
    date: "2026-01-25",
    status: "Waiting",
    passengers: 1
  }
];

export default function MyBookingsPage() {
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '28px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #404040, #737373)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Ticket style={{ width: '24px', height: '24px', color: '#ffffff' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', margin: 0 }}>My Bookings</h1>
            <p style={{ fontSize: '14px', color: '#737373', margin: 0 }}>View and manage your tickets</p>
          </div>
        </div>

        {SAMPLE_BOOKINGS.map((booking, i) => (
          <div key={i} style={{
            padding: '24px',
            background: '#1a1a1a',
            border: '1px solid #333333',
            borderRadius: '16px',
            marginBottom: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
              <p style={{ fontSize: '12px', color: '#737373', margin: '0 0 4px' }}>PNR: {booking.pnr}</p>
                <p style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff', margin: 0 }}>{booking.ticketNumber}</p>
              </div>
              <div style={{
                padding: '6px 14px',
                background: booking.status === "Confirmed" 
                  ? 'rgba(34, 197, 94, 0.1)'
                  : 'rgba(234, 179, 8, 0.1)',
                border: `1px solid ${booking.status === "Confirmed" ? 'rgba(34, 197, 94, 0.3)' : 'rgba(234, 179, 8, 0.3)'}`,
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: '600',
                color: booking.status === "Confirmed" ? '#22c55e' : '#eab308'
              }}>
                {booking.status}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <MapPin style={{ width: '16px', height: '16px', color: '#737373' }} />
              <span style={{ fontSize: '14px', color: '#e5e5e5' }}>
                {booking.from.split(" (")[0]} → {booking.to.split(" (")[0]}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '24px', fontSize: '13px', color: '#737373' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar style={{ width: '14px', height: '14px' }} />
                {booking.date}
              </div>
              <div>
                {booking.passengers} Passenger{booking.passengers > 1 ? 's' : ''}
              </div>
            </div>
          </div>
        ))}

        <Link href="/">
          <button style={{
            width: '100%',
            height: '52px',
            background: 'linear-gradient(135deg, #404040, #525252, #737373)',
            border: 'none',
            borderRadius: '12px',
            fontSize: '15px',
            fontWeight: '600',
            color: '#ffffff',
            cursor: 'pointer',
            boxShadow: '0 4px 14px -3px rgba(0, 0, 0, 0.4)',
            marginTop: '8px'
          }}>
            Book New Ticket
          </button>
        </Link>
      </div>
    </div>
  );
}
