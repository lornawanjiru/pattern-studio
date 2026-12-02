const ARMHOLE_ADJUST = 2; // inches: armhole depth = bust / 4 - 2

function Stat({ label, value }) {
  return (
    <div className="stat">
      <dt>{label}</dt>
      <dd>{value}<small>in</small></dd>
    </div>
  );
}

function PatternInfo({ bust, waist, napeToWaist, acrossShoulders, neck, shoulderToBust, ease = 1 }) {
  const quarterBust = bust / 4 + ease;
  const armholeDepth = bust / 4 - ARMHOLE_ADJUST;

  return (
    <div className="summary">
      <h3>Draft numbers</h3>
      <dl className="stats highlight">
        <Stat label="Quarter bust + ease" value={quarterBust} />
        <Stat label="Armhole depth" value={armholeDepth} />
        <div className="stat">
          <dt>Frame</dt>
          <dd>{quarterBust} × {napeToWaist}<small>in</small></dd>
        </div>
      </dl>

      <h3>Measurements</h3>
      <dl className="stats">
        <Stat label="Bust" value={bust} />
        <Stat label="Waist" value={waist} />
        <Stat label="Nape to waist" value={napeToWaist} />
        <Stat label="Across shoulders" value={acrossShoulders} />
        <Stat label="Neck" value={neck} />
        <Stat label="Shoulder to bust" value={shoulderToBust} />
      </dl>
    </div>
  );
}

export default PatternInfo;
