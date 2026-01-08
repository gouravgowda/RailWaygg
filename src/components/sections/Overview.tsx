export default function Overview() {
  return (
    <section className="section-alt">
      <div className="container">
        <h2 className="heading-lg mb-8">Project Overview</h2>
        <div className="divider"></div>
        <p className="body-text mb-6">
          The Railway Reservation System is a console-based application developed in C that simulates 
          the ticket booking and cancellation process of Indian Railways. The system efficiently manages 
          passenger reservations using fundamental data structures.
        </p>
        <p className="body-text mb-6">
          This project demonstrates the practical implementation of Linked Lists for managing passenger 
          records and Queues for handling waiting list operations. When the confirmed list reaches 
          capacity, additional bookings are automatically added to thetaiting list.
        </p>
        <p className="body-text">
          Upon cancellation, passengers from the waiting list are automatically promoted to the confirmed 
          list following First-In-First-Out (FIFO) order, ensuring fair allocation of seats.
        </p>
      </div>
    </section>
  );
}
