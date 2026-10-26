export default function HousePage({ home, onBack }) {
  return (
    <div className="house-page">
      <button type="button" className="back-button" onClick={onBack}>
        Back
      </button>

      <h1>{home?.houseName ?? 'House'}</h1>
      <p>House details will go here.</p>
    </div>
  );
}
