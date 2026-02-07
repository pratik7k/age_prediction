import "./PredictionResult.css";

function PredictionResult({
  result,
  comparison,
  actualAgeYears,
  actualAgeMonths,
}) {
  return (
    <div className="prediction-result">
      <h2>Assessment Results</h2>

      {result.note && <div className="demo-notice">{result.note}</div>}

      <div className="result-grid">
        <div className="result-card main-result">
          <div className="result-content">
            <h3>Predicted Bone Age</h3>
            <div className="result-value primary">
              {result.bone_age_years} years
            </div>
            <div className="result-subvalue">
              ({result.bone_age_months} months)
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="result-content">
            <h3>Age Group Classification</h3>
            <div className="result-value">{result.age_group_label}</div>
            <div className="result-subvalue">
              Category: {result.age_group_id}
            </div>
          </div>
        </div>

        <div className="result-card">
          <div className="result-content">
            <h3>Reference Range</h3>
            <div className="result-value">
              {Math.floor(result.age_range_months[0] / 12)} -{" "}
              {Math.floor(result.age_range_months[1] / 12)} years
            </div>
            <div className="result-subvalue">
              ({result.age_range_months[0]} - {result.age_range_months[1]}{" "}
              months)
            </div>
          </div>
        </div>
      </div>

      {comparison && (
        <div className="comparison-section">
          <h3>Comparative Analysis</h3>
          <div className="comparison-grid">
            <div className="comparison-card actual-age">
              <div className="comparison-content">
                <h4>Chronological Age</h4>
                <div className="comparison-value">
                  {actualAgeYears || 0} years {actualAgeMonths || 0} months
                </div>
                <div className="comparison-subvalue">
                  ({comparison.actualTotal} months)
                </div>
              </div>
            </div>

            <div className={`comparison-card status-${comparison.status}`}>
              <div className="comparison-content">
                <h4>Age Variance</h4>
                <div className="comparison-value">
                  {comparison.status === "advanced" &&
                    `+${comparison.differenceYears} years`}
                  {comparison.status === "delayed" &&
                    `-${comparison.differenceYears} years`}
                  {comparison.status === "similar" && "Within Normal Range"}
                </div>
                <div className="comparison-subvalue">
                  {comparison.status !== "similar" &&
                    `(${comparison.differenceMonths} months)`}
                </div>
              </div>
            </div>

            <div
              className={`comparison-card interpretation-${comparison.status}`}
            >
              <div className="comparison-content">
                <h4>Clinical Interpretation</h4>
                <div className="comparison-interpretation">
                  {comparison.status === "advanced" && (
                    <span>
                      Bone maturation appears <strong>accelerated</strong>{" "}
                      relative to chronological age
                    </span>
                  )}
                  {comparison.status === "delayed" && (
                    <span>
                      Bone maturation appears <strong>delayed</strong> relative
                      to chronological age
                    </span>
                  )}
                  {comparison.status === "similar" && (
                    <span>
                      Bone maturation is <strong>appropriate</strong> for
                      chronological age
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="disclaimer">
        <strong>Clinical Notice:</strong> This AI-assisted assessment is
        intended for use by qualified healthcare professionals only. Results
        should be interpreted in conjunction with clinical history, physical
        examination, and other diagnostic findings. This tool does not replace
        professional medical judgment.
      </div>
    </div>
  );
}

export default PredictionResult;
