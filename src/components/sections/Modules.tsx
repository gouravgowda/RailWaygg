export default function Modules() {
  return (
    <section className="section-alt">
      <div className="container">
        <h2 className="heading-lg mb-8">Module Description</h2>
        <div className="divider"></div>
        
        <div className="space-y-6">
          {/* Booking Module */}
          <div className="card">
            <h3 className="heading-md mb-3">Ticket Booking Module</h3>
            <p className="body-text">
              Handles new reservations by collecting passenger details (name, age) and generating 
              a unique ticket number. If confirmed seats are available, the passenger is added to 
              the confirmed list. Otherwise, they are placed in the waiting queue.
            </p>
          </div>

          {/* Cancellation Module */}
          <div className="card">
            <h3 className="heading-md mb-3">Ticket Cancellation Module</h3>
            <p className="body-text">
              Processes cancellation requests by searching for the ticket number in the confirmed list. 
              Upon successful cancellation, the first passenger from the waiting queue is automatically 
              promoted to the confirmed list.
            </p>
          </div>

          {/* Display Module */}
          <div className="card">
            <h3 className="heading-md mb-3">Display Module</h3>
            <p className="body-text">
              Provides functionality to view all passengers in both the confirmed list and waiting list. 
              Displays complete details including ticket number, passenger name, and age in a formatted output.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
