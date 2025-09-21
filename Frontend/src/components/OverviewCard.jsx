const OverviewCard = ({ icon, label, amount, type }) => {
  return (
    <div className={`overview-card ${type}`}>
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <p className="card-label">{label}</p>
        <p className="card-amount">{amount}</p>
      </div>
    </div>
  );
};

export default OverviewCard;
