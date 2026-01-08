export default function Problem() {
  return (
    <section className="section-alt">
      <div className="container">
        <h2 className="heading-lg mb-8">Problem Statement</h2>
        <div className="divider"></div>
        <p className="body-text mb-6">
          Traditional railway reservation systems face challenges in efficiently managing limited seats 
          and maintaining a fair waiting list when demand exceeds capacity.
        </p>
        <p className="body-text mb-6">
          The core problem is to design a system that can dynamically handle ticket bookings, manage 
          a confirmed passenger list with fixed capacity, maintain a waiting list for overflow bookings, 
          and automatically promote waiting passengers when cancellations occur.
        </p>
        <p className="body-text">
          This project addresses these challenges by implementing appropriate data structures that 
          provide efficient insertion, deletion, and traversal operations while maintaining data integrity.
        </p>
      </div>
    </section>
  );
}
