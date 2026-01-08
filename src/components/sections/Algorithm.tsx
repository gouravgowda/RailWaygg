export default function Algorithm() {
  return (
    <section className="section-alt">
      <div className="container">
        <h2 className="heading-lg mb-8">Algorithm</h2>
        <div className="divider"></div>
        
        <div className="space-y-8">
          {/* Booking Algorithm */}
          <div>
            <h3 className="heading-md mb-4">Booking Algorithm</h3>
            <div className="card">
              <ol className="list-decimal list-inside space-y-3 text-[#999999]">
                <li>Start</li>
                <li>Input passenger name and age</li>
                <li>Generate unique ticket number</li>
                <li>Check if confirmed list count &lt; MAX_SEATS</li>
                <li>If yes, create new node and add to confirmed list</li>
                <li>If no, add passenger to waiting queue (enqueue)</li>
                <li>Display booking confirmation with ticket details</li>
                <li>End</li>
              </ol>
            </div>
          </div>

          {/* Cancellation Algorithm */}
          <div>
            <h3 className="heading-md mb-4">Cancellation Algorithm</h3>
            <div className="card">
              <ol className="list-decimal list-inside space-y-3 text-[#999999]">
                <li>Start</li>
                <li>Input ticket number to cancel</li>
                <li>Search for ticket in confirmed list</li>
                <li>If not found, display error message</li>
                <li>If found, remove node from confirmed list</li>
                <li>Check if waiting queue is not empty</li>
                <li>If yes, dequeue first passenger and add to confirmed list</li>
                <li>Display cancellation confirmation</li>
                <li>End</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
