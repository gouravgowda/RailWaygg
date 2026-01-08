export default function Limitations() {
  return (
    <section className="section-alt">
      <div className="container">
        <h2 className="heading-lg mb-8">Limitations</h2>
        <div className="divider"></div>
        <ul className="bullet-list">
          <li>Console-based interface lacks graphical user experience</li>
          <li>No persistent storage - data is lost when program terminates</li>
          <li>Single train route - does not support multiple trains or routes</li>
          <li>No date-based booking or scheduling functionality</li>
          <li>Limited passenger information (only name and age stored)</li>
          <li>No payment integration or fare calculation</li>
          <li>Sequential search for cancellation can be slow for large lists</li>
          <li>No authentication or user account management</li>
        </ul>
      </div>
    </section>
  );
}
