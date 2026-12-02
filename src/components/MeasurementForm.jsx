import { checkMeasurement, RANGES } from '../utils/checkMeasurement';

// One reusable field: label + input + error message
function MeasurementField({ id, label, value, setValue, range }) {
  const [min, max] = range;
  // Only show an error once the user has typed something
  const error = value === '' ? '' : checkMeasurement(value, min, max);

  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          step="0.25"
          placeholder={`${min}–${max}`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        <span className="unit">in</span>
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}

function MeasurementForm({
  bust, setBust,
  waist, setWaist,
  napeToWaist, setNapeToWaist,
  acrossShoulders, setAcrossShoulders,
  neck, setNeck,
  shoulderToBust, setShoulderToBust,
}) {
  const values = [bust, waist, napeToWaist, acrossShoulders, neck, shoulderToBust];
  const ranges = Object.values(RANGES);
  const done = values.filter((v, i) => checkMeasurement(v, ...ranges[i]) === '').length;

  return (
    <form className="panel" onSubmit={(e) => e.preventDefault()}>
      <div className="panel-header">
        <span className="eyebrow">Step 1</span>
        <h2>Client measurements</h2>
        <p>All measurements in inches.</p>
      </div>

      <div className="fields">

      <MeasurementField id="bust" label="Bust"
        value={bust} setValue={setBust} range={RANGES.bust} />

      <MeasurementField id="waist" label="Waist"
        value={waist} setValue={setWaist} range={RANGES.waist} />

      <MeasurementField id="napeToWaist" label="Nape to waist"
        value={napeToWaist} setValue={setNapeToWaist} range={RANGES.napeToWaist} />

      <MeasurementField id="acrossShoulders" label="Across shoulders"
        value={acrossShoulders} setValue={setAcrossShoulders} range={RANGES.acrossShoulders} />

      <MeasurementField id="neck" label="Neck"
        value={neck} setValue={setNeck} range={RANGES.neck} />

      <MeasurementField id="shoulderToBust" label="Shoulder to bust"
        value={shoulderToBust} setValue={setShoulderToBust} range={RANGES.shoulderToBust} />
      </div>

      <div className="progress">
        <div className="progress-label">
          <span>Measurements complete</span>
          <span>{done} / {values.length}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(done / values.length) * 100}%` }} />
        </div>
      </div>
    </form>
  );
}

export default MeasurementForm;