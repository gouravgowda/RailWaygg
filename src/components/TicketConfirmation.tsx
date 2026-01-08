"use client";

import { TicketData } from "@/app/page";
import { CheckCircle, Clock, Download, Plus, User, Train, Printer } from "lucide-react";

interface TicketConfirmationProps {
  ticket: TicketData;
  onNewBooking: () => void;
}

export default function TicketConfirmation({ ticket, onNewBooking }: TicketConfirmationProps) {
  const isConfirmed = ticket.status === "Confirmed";

  const cardStyle: React.CSSProperties = {
    background: '#141414',
    borderRadius: '20px',
    padding: '32px',
    border: '1px solid #262626',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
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
          background: '#525252',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          fontWeight: '700',
          fontSize: '14px',
          boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.4)'
        }}>✓</div>
      </div>

      <div style={{
        background: isConfirmed 
          ? 'rgba(34, 197, 94, 0.1)' 
          : 'rgba(234, 179, 8, 0.1)',
        border: `1px solid ${isConfirmed ? 'rgba(34, 197, 94, 0.3)' : 'rgba(234, 179, 8, 0.3)'}`,
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '28px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '16px',
            background: isConfirmed ? 'rgba(34, 197, 94, 0.15)' : 'rgba(234, 179, 8, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {isConfirmed ? (
              <CheckCircle style={{ width: '32px', height: '32px', color: '#22c55e' }} />
            ) : (
              <Clock style={{ width: '32px', height: '32px', color: '#d97706' }} />
            )}
          </div>
          <div>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: '700', 
              color: isConfirmed ? '#22c55e' : '#eab308',
              margin: '0 0 6px 0'
            }}>
              {isConfirmed ? "Booking Confirmed!" : "Waiting List"}
            </h2>
            <p style={{ fontSize: '14px', color: '#a3a3a3', margin: 0 }}>
              {isConfirmed 
                ? "Your ticket has been booked successfully" 
                : "You are on the waiting list for confirmation"}
            </p>
          </div>
        </div>
      </div>

      {/* Ticket Info */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
        <div style={{
          background: '#1a1a1a',
          border: '1px solid #333333',
          borderRadius: '14px',
          padding: '18px 22px'
        }}>
          <p style={{ fontSize: '12px', fontWeight: '600', color: '#737373', margin: '0 0 6px 0' }}>PNR Number</p>
          <p style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', margin: 0, fontFamily: 'monospace' }}>
            {ticket.pnr}
          </p>
        </div>
        <div style={{
          background: '#1a1a1a',
          border: '1px solid #333333',
          borderRadius: '14px',
          padding: '18px 22px'
        }}>
          <p style={{ fontSize: '12px', fontWeight: '600', color: '#737373', margin: '0 0 6px 0' }}>Ticket Number</p>
          <p style={{ fontSize: '22px', fontWeight: '700', color: '#ffffff', margin: 0, fontFamily: 'monospace' }}>
            {ticket.ticketNumber}
          </p>
        </div>
      </div>

      <div style={{
        background: '#1a1a1a',
        border: '1px solid #333333',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <Train style={{ width: '20px', height: '20px', color: '#737373' }} />
          <span style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff' }}>Journey Details</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', paddingTop: '4px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#525252' }} />
            <div style={{ width: '2px', height: '40px', background: 'linear-gradient(180deg, #525252, #737373)' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#737373' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '11px', fontWeight: '600', color: '#525252', margin: '0 0 4px 0' }}>FROM</p>
              <p style={{ fontSize: '15px', fontWeight: '600', color: '#ffffff', margin: 0 }}>{ticket.booking.from}</p>
            </div>
            <div>
              <p style={{ fontSize: '11px', fontWeight: '600', color: '#525252', margin: '0 0 4px 0' }}>TO</p>
              <p style={{ fontSize: '15px', fontWeight: '600', color: '#ffffff', margin: 0 }}>{ticket.booking.to}</p>
            </div>
          </div>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr 1fr', 
          gap: '16px',
          paddingTop: '20px',
          borderTop: '1px solid #333333'
        }}>
          <div>
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#525252', margin: '0 0 4px 0' }}>DATE</p>
            <p style={{ fontSize: '14px', fontWeight: '500', color: '#e5e5e5', margin: 0 }}>{ticket.booking.date}</p>
          </div>
          <div>
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#525252', margin: '0 0 4px 0' }}>CLASS</p>
            <p style={{ fontSize: '14px', fontWeight: '500', color: '#e5e5e5', margin: 0 }}>{ticket.booking.trainClass}</p>
          </div>
          <div>
            <p style={{ fontSize: '11px', fontWeight: '600', color: '#525252', margin: '0 0 4px 0' }}>QUOTA</p>
            <p style={{ fontSize: '14px', fontWeight: '500', color: '#e5e5e5', margin: 0 }}>{ticket.booking.quota}</p>
          </div>
        </div>
      </div>

      <div style={{
        background: '#1a1a1a',
        border: '1px solid #333333',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '28px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <User style={{ width: '20px', height: '20px', color: '#737373' }} />
          <span style={{ fontSize: '16px', fontWeight: '600', color: '#ffffff' }}>
            Passengers ({ticket.passengers.length})
          </span>
        </div>
        
        {ticket.passengers.map((p, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 0',
            borderBottom: i < ticket.passengers.length - 1 ? '1px solid #333333' : 'none'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #404040, #737373)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: '700',
                color: '#ffffff'
              }}>{i + 1}</span>
              <span style={{ fontSize: '15px', fontWeight: '500', color: '#ffffff' }}>{p.name}</span>
            </div>
            <span style={{ fontSize: '14px', color: '#737373' }}>
              {p.age} yrs • {p.gender}
            </span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <button style={{
          flex: 1,
          height: '52px',
          background: '#ffffff',
          border: '2px solid #e2e8f0',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: '600',
          color: '#475569',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          cursor: 'pointer'
        }}>
          <Download style={{ width: '18px', height: '18px' }} />
          Download
        </button>
        <button style={{
          flex: 1,
          height: '52px',
          background: '#ffffff',
          border: '2px solid #e2e8f0',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: '600',
          color: '#475569',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          cursor: 'pointer'
        }}>
          <Printer style={{ width: '18px', height: '18px' }} />
          Print
        </button>
        <button 
          onClick={onNewBooking}
          style={{
            flex: 1,
            height: '52px',
            background: 'linear-gradient(135deg, #404040 0%, #525252 50%, #737373 100%)',
            border: 'none',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '600',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 14px -3px rgba(0, 0, 0, 0.4)'
          }}
        >
          <Plus style={{ width: '18px', height: '18px' }} />
          New Booking
        </button>
      </div>
    </div>
  );
}
