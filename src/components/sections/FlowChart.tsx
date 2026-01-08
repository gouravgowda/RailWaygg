export default function FlowChart() {
  return (
    <section className="section-alt">
      <div className="container">
        <h2 className="heading-lg mb-8">System Flow</h2>
        <div className="divider"></div>
        
        <div className="card">
          <div className="space-y-0">
            <div className="flow-step">
              <span className="text-[#cccccc]">User initiates booking request</span>
            </div>
            <div className="flow-line"></div>
            
            <div className="flow-step">
              <span className="text-[#cccccc]">System collects passenger details</span>
            </div>
            <div className="flow-line"></div>
            
            <div className="flow-step">
              <span className="text-[#cccccc]">Check seat availability</span>
            </div>
            <div className="flow-line"></div>
            
            <div className="flex gap-8 pl-6 py-4">
              <div className="flex-1">
                <div className="text-sm text-[#666666] mb-2">Seats Available</div>
                <div className="text-[#00ff00]">→ Add to Confirmed List</div>
              </div>
              <div className="flex-1">
                <div className="text-sm text-[#666666] mb-2">No Seats</div>
                <div className="text-[#ffaa00]">→ Add to Waiting Queue</div>
              </div>
            </div>
            <div className="flow-line"></div>
            
            <div className="flow-step">
              <span className="text-[#cccccc]">On cancellation, check waiting queue</span>
            </div>
            <div className="flow-line"></div>
            
            <div className="flow-step">
              <span className="text-[#cccccc]">Promote first waiting passenger to confirmed</span>
            </div>
            <div className="flow-line"></div>
            
            <div className="flow-step">
              <span className="text-[#cccccc]">Update lists and display status</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
