"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import TrainAnimation from "@/components/TrainAnimation";
import BookingForm from "@/components/BookingForm";
import PassengerForm from "@/components/PassengerForm";
import TicketConfirmation from "@/components/TicketConfirmation";
import Features from "@/components/Features";

export interface BookingData {
  from: string;
  to: string;
  date: string;
  trainClass: string;
  quota: string;
}

export interface PassengerData {
  name: string;
  age: string;
  gender: string;
}

export interface TicketData {
  ticketNumber: string;
  pnr: string;
  booking: BookingData;
  passengers: PassengerData[];
  status: "Confirmed" | "Waiting";
}

export default function Home() {
  const [step, setStep] = useState<"search" | "passengers" | "confirmed">("search");
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [ticket, setTicket] = useState<TicketData | null>(null);

  const handleSearch = (data: BookingData) => {
    setBooking(data);
    setStep("passengers");
  };

  const handleBooking = (passengers: PassengerData[]) => {
    if (!booking) return;
    
    const ticketData: TicketData = {
      ticketNumber: "TKT" + Math.random().toString(36).substring(2, 8).toUpperCase(),
      pnr: Math.random().toString().substring(2, 12),
      booking,
      passengers,
      status: Math.random() > 0.3 ? "Confirmed" : "Waiting",
    };
    
    setTicket(ticketData);
    setStep("confirmed");
  };

  const handleNewBooking = () => {
    setBooking(null);
    setTicket(null);
    setStep("search");
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: '#000000'
    }}>
      {/* Fixed Navbar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100
      }}>
        <Navbar />
      </div>
      
      {step === "search" && (
        <>
          {/* Train Animation Hero Section */}
          <TrainAnimation />
          
          {/* Booking Form Section */}
          <div style={{
            background: 'linear-gradient(180deg, #000000 0%, #0a0a0a 10%, #111111 100%)',
            padding: '80px 24px 60px',
            position: 'relative',
            zIndex: 10
          }}>
            {/* Section header */}
            <div style={{ 
              textAlign: 'center', 
              marginBottom: '48px',
              maxWidth: '600px',
              margin: '0 auto 48px'
            }}>
              <h2 style={{ 
                fontSize: '32px', 
                fontWeight: '700', 
                color: '#ffffff',
                marginBottom: '16px'
              }}>
                Start Your Journey
              </h2>
              <p style={{ 
                fontSize: '16px',
                color: '#737373',
                lineHeight: '1.6'
              }}>
                Search and book tickets across all Indian Railway routes
              </p>
            </div>
            
            <BookingForm onSubmit={handleSearch} />
          </div>
          
          {/* Features Section */}
          <Features />
        </>
      )}
      
      {step === "passengers" && booking && (
        <main style={{ padding: '120px 24px 48px', background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0f0f0f 100%)' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <PassengerForm 
              booking={booking} 
              onSubmit={handleBooking}
              onBack={() => setStep("search")}
            />
          </div>
        </main>
      )}
      
      {step === "confirmed" && ticket && (
        <main style={{ padding: '120px 24px 48px', background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0f0f0f 100%)' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <TicketConfirmation 
              ticket={ticket}
              onNewBooking={handleNewBooking}
            />
          </div>
        </main>
      )}
    </div>
  );
}
