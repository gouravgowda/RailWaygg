import { Zap, Lock, Headphones, CreditCard, MapPin, Bell } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Booking",
    description: "Book tickets in under 2 minutes with our streamlined process"
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "Bank-grade encryption for all your transactions"
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer assistance for all queries"
  },
  {
    icon: CreditCard,
    title: "Easy Refunds",
    description: "Hassle-free cancellation and quick refund processing"
  },
  {
    icon: MapPin,
    title: "Live Tracking",
    description: "Real-time train status and location updates"
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Get notified about PNR status and train delays"
  }
];

export default function Features() {
  return (
    <section style={{ 
      padding: '80px 24px',
      background: 'linear-gradient(180deg, #0a0a0a 0%, #111111 100%)'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            color: '#ffffff',
            marginBottom: '16px'
          }}>
            Why Choose <span style={{ 
              background: 'linear-gradient(135deg, #a3a3a3, #d4d4d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>RailEase</span>?
          </h2>
          <p style={{ 
            fontSize: '16px',
            color: '#737373',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Experience the most convenient way to book train tickets with features designed for modern travelers
          </p>
        </div>

        {/* Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px'
        }}>
          {features.map((feature, index) => (
            <div 
              key={index}
              style={{
                background: '#141414',
                borderRadius: '16px',
                padding: '28px',
                border: '1px solid #262626',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = '#404040';
                e.currentTarget.style.boxShadow = '0 12px 24px -8px rgba(0, 0, 0, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#262626';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.2)';
              }}
            >
              {/* Icon */}
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #404040 0%, #737373 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.3)'
              }}>
                <feature.icon style={{ width: '28px', height: '28px', color: '#ffffff' }} />
              </div>
              
              {/* Title */}
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#ffffff',
                marginBottom: '8px'
              }}>
                {feature.title}
              </h3>
              
              {/* Description */}
              <p style={{
                fontSize: '14px',
                color: '#737373',
                lineHeight: '1.6'
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
