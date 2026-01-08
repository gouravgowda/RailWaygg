export default function SampleOutput() {
  return (
    <section className="section-alt">
      <div className="container">
        <h2 className="heading-lg mb-8">Sample Output</h2>
        <div className="divider"></div>
        
        <div className="terminal">
          <div className="mb-4">
            <span className="prompt">===== RAILWAY RESERVATION SYSTEM =====</span>
          </div>
          <div className="mb-2">
            <span className="prompt">1.</span> <span className="output">Book Ticket</span>
          </div>
          <div className="mb-2">
            <span className="prompt">2.</span> <span className="output">Cancel Ticket</span>
          </div>
          <div className="mb-2">
            <span className="prompt">3.</span> <span className="output">Display Confirmed List</span>
          </div>
          <div className="mb-2">
            <span className="prompt">4.</span> <span className="output">Display Waiting List</span>
          </div>
          <div className="mb-4">
            <span className="prompt">5.</span> <span className="output">Exit</span>
          </div>
          
          <div className="mb-2">
            <span className="prompt">Enter choice:</span> <span>1</span>
          </div>
          <div className="mb-2">
            <span className="prompt">Enter passenger name:</span> <span>John Doe</span>
          </div>
          <div className="mb-2">
            <span className="prompt">Enter passenger age:</span> <span>28</span>
          </div>
          <div className="mb-4">
            <span className="text-[#00ff00]">✓ Booking Confirmed! Ticket No: 1001</span>
          </div>
          
          <div className="mb-2">
            <span className="prompt">Enter choice:</span> <span>2</span>
          </div>
          <div className="mb-2">
            <span className="prompt">Enter ticket number to cancel:</span> <span>1001</span>
          </div>
          <div className="mb-2">
            <span className="text-[#ffaa00]">✓ Ticket 1001 cancelled successfully</span>
          </div>
          <div>
            <span className="text-[#00ff00]">✓ Passenger from waiting list promoted</span>
          </div>
        </div>
      </div>
    </section>
  );
}
