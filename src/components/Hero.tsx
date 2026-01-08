import { Users, Clock, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section style={{
      paddingTop: '60px',
      paddingBottom: '80px',
      paddingLeft: '24px',
      paddingRight: '24px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      background: 'transparent'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '0',
        left: '20%',
        width: '300px',
        height: '300px',
        background: 'rgba(82, 82, 82, 0.15)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        top: '50px',
        right: '20%',
        width: '400px',
        height: '400px',
        background: 'rgba(115, 115, 115, 0.1)',
        borderRadius: '50%',
        filter: 'blur(80px)',
        zIndex: 0
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 18px',
          borderRadius: '50px',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#a3a3a3',
          fontSize: '14px',
          fontWeight: '500',
          marginBottom: '28px'
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#737373',
            animation: 'pulse 2s infinite'
          }} />
          Trusted by 1M+ travelers
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 52px)',
          fontWeight: '700',
          color: '#ffffff',
          marginBottom: '20px',
          maxWidth: '800px',
          marginLeft: 'auto',
          marginRight: 'auto',
          lineHeight: '1.2'
        }}>
          Book Train Tickets{" "}
          <span style={{
            background: 'linear-gradient(135deg, #a3a3a3 0%, #d4d4d4 50%, #e5e5e5 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Effortlessly</span>
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: '18px',
          color: '#a3a3a3',
          maxWidth: '600px',
          margin: '0 auto 32px auto',
          lineHeight: '1.6'
        }}>
          Experience seamless railway booking across Indian Railways. 
          Fast, reliable, and secure reservations at your fingertips.
        </p>

        {/* Stats */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '32px',
          fontSize: '14px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a3a3a3' }}>
            <Users style={{ width: '20px', height: '20px', color: '#737373' }} />
            <span><strong style={{ color: '#ffffff' }}>1M+</strong> Happy Users</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a3a3a3' }}>
            <Clock style={{ width: '20px', height: '20px', color: '#737373' }} />
            <span><strong style={{ color: '#ffffff' }}>2 Min</strong> Avg. Booking Time</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a3a3a3' }}>
            <Shield style={{ width: '20px', height: '20px', color: '#737373' }} />
            <span><strong style={{ color: '#ffffff' }}>100%</strong> Secure Payments</span>
          </div>
        </div>
      </div>
    </section>
  );
}
