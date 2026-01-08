export default function DataStructures() {
  return (
    <section className="section-alt">
      <div className="container">
        <h2 className="heading-lg mb-8">Data Structures Used</h2>
        <div className="divider"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Linked List Card */}
          <div className="card">
            <h3 className="heading-md mb-4">Linked List</h3>
            <p className="body-text mb-4">
              Used for managing the confirmed passenger list. Each node contains passenger details 
              and a pointer to the next node.
            </p>
            <div className="text-sm text-[#555555] space-y-2">
              <p>• Dynamic memory allocation</p>
              <p>• O(1) insertion at head/tail</p>
              <p>• O(n) search and deletion</p>
              <p>• No fixed size limitation</p>
            </div>
          </div>

          {/* Queue Card */}
          <div className="card">
            <h3 className="heading-md mb-4">Queue</h3>
            <p className="body-text mb-4">
              Used for the waiting list implementation. Follows FIFO principle ensuring fair 
              seat allocation order.
            </p>
            <div className="text-sm text-[#555555] space-y-2">
              <p>• First-In-First-Out ordering</p>
              <p>• O(1) enqueue operation</p>
              <p>• O(1) dequeue operation</p>
              <p>• Fair waiting list management</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
