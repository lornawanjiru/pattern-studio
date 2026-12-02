import './App.css';
import { useState } from 'react';
import Header from './components/Header';
import MeasurementForm from './components/MeasurementForm';
import PatternCanvas from './components/PatternCanvas';
import PatternInfo from './components/PatternInfo';
import Footer from './components/Footer';
import { checkMeasurement, RANGES } from './utils/checkMeasurement';
import TutorBox from './components/TutorBox';

function App() {
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [napeToWaist, setNapeToWaist] = useState('');
  const [acrossShoulders, setAcrossShoulders] = useState('');
  const [neck, setNeck] = useState('');
  const [shoulderToBust, setShoulderToBust] = useState('');

  const isValid =
    checkMeasurement(bust, ...RANGES.bust) === '' &&
    checkMeasurement(waist, ...RANGES.waist) === '' &&
    checkMeasurement(napeToWaist, ...RANGES.napeToWaist) === '' &&
    checkMeasurement(acrossShoulders, ...RANGES.acrossShoulders) === '' &&
    checkMeasurement(neck, ...RANGES.neck) === '' &&
    checkMeasurement(shoulderToBust, ...RANGES.shoulderToBust) === '';

  const apiMeasurements = {
    bust: Number(bust),
    waist: Number(waist),
    nape_to_waist: Number(napeToWaist),
    across_shoulders: Number(acrossShoulders),
    neck: Number(neck),
    shoulder_to_bust: Number(shoulderToBust)
  };

  return (
    <div className="app">
      <Header />

      <main className="workspace">
        <MeasurementForm
          bust={bust} setBust={setBust}
          waist={waist} setWaist={setWaist}
          napeToWaist={napeToWaist} setNapeToWaist={setNapeToWaist}
          acrossShoulders={acrossShoulders} setAcrossShoulders={setAcrossShoulders}
          neck={neck} setNeck={setNeck}
          shoulderToBust={shoulderToBust} setShoulderToBust={setShoulderToBust}
        />

        <section className="panel draft-panel">
          <div className="panel-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Step 2</span>
            <h2>Bodice draft</h2>
          </div>

          {isValid ? (
            <>
              <div className="canvas-wrap">
                <PatternCanvas
                  bust={Number(bust)}
                  napeToWaist={Number(napeToWaist)}
                  shoulderToBust={Number(shoulderToBust)}
                />
              </div>
              <PatternInfo
                bust={Number(bust)}
                waist={Number(waist)}
                napeToWaist={Number(napeToWaist)}
                acrossShoulders={Number(acrossShoulders)}
                neck={Number(neck)}
                shoulderToBust={Number(shoulderToBust)}
              />
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-icon" aria-hidden="true">📐</div>
              <h3>Your draft will appear here</h3>
              <p>Fill in all six measurements to generate the pattern frame.</p>
            </div>
          )}
        </section>
      </main>

      {isValid && <TutorBox measurements={apiMeasurements} />}

      <Footer />
    </div>
  );
}

export default App;