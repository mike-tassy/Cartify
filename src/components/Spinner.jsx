const Spinner = ({ text = "LOADING" }) => {
  return (
    <div className="spinner-overlay">
      <div className="spinner-text-wrapper">
        <div className="spinner-text-outline">{text}</div>
        <div className="spinner-text-fill">{text}</div>
      </div>
    </div>
  );
};

export default Spinner;
