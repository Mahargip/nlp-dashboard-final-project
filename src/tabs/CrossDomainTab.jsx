import React, { useState } from 'react';
import { BarChart } from '../components/CustomCharts';
import { AlertCircle } from 'lucide-react';

const CrossDomainTab = () => {
  const [selectedWord, setSelectedWord] = useState(null);

  const crossDomainMetrics = [
    { label: 'KNN (Baseline)', value: 19.0 },
    { label: 'Naive Bayes (Baseline)', value: 19.0 },
    { label: 'SVM (Baseline)', value: 18.0 },
    { label: 'BERT (Direct Transfer)', value: 13.74 },
    { label: 'RoBERTa (Direct Transfer)', value: 18.30 },
    { label: 'DeBERTa (Direct Transfer)', value: 19.07 },
  ];

  const wordShiftData = [
    { word: 'Trump / Clinton', domain: 'primary', freq: 'Very High', reason: 'Focus of US political news from 2016 (ISOT)' },
    { word: 'White House / Senate', domain: 'primary', freq: 'Very High', reason: 'Structured formal governance reports (ISOT)' },
    { word: 'COVID-19 / Vaccine', domain: 'secondary', freq: 'Very High', reason: 'Modern healthcare issues and pandemic reporting (WELFake)' },
    { word: 'Coronavirus / Lockdown', domain: 'secondary', freq: 'Very High', reason: 'Absent in older political corpora (WELFake)' },
    { word: 'Twitter / Slang / Slams', domain: 'secondary', freq: 'Very High', reason: 'Informal text patterns from social media sources (WELFake)' },
    { word: 'Fauci / Pfizer', domain: 'secondary', freq: 'Very High', reason: 'New entities emerging post-2020 (WELFake)' },
  ];

  return (
    <div className="tab-pane fade-in">
      <div className="tab-header">
        <h1 className="text-gradient-primary">Domain Shift & Cross-Domain Challenge</h1>
        <p className="tab-subtitle">How lexical discrepancies and topical variations collapse classification performance without explicit adaptation.</p>
      </div>

      {/* Degradation Warning Banner */}
      <div className="warning-banner glass-panel" style={{ borderLeft: '5px solid var(--color-danger)', background: 'rgba(239, 68, 68, 0.05)', display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px' }}>
        <AlertCircle className="text-danger" size={36} style={{ flexShrink: 0 }} />
        <div>
          <h3 className="text-danger">Extreme Performance Degradation (Domain Shift)</h3>
          <p style={{ fontSize: '13px', color: '#cbd5e1', marginTop: '4px' }}>
            Models trained on the <strong>Primary Dataset (ISOT)</strong> experience severe performance collapse when evaluated directly on the <strong>Secondary Dataset (WELFake)</strong>. F1-scores drop from ~99% down to <strong>13% - 19%</strong>.
          </p>
        </div>
      </div>

      <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '20px' }}>
        {/* Chart */}
        <div className="glass-panel">
          <div className="panel-header">
            <h2>Cross-Domain Performance Without Adaptation (Weighted-F1 %)</h2>
          </div>
          <p className="description-text" style={{ marginBottom: '15px' }}>
            All models (including both TF-IDF statistical baselines and deep learning Transformer backbones) fail to generalize directly due to data distribution mismatch.
          </p>
          <div style={{ marginTop: '20px' }}>
            <BarChart data={crossDomainMetrics} height={300} yMax={100} />
          </div>
        </div>

        {/* Explain Vocabulary Gap */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <div className="panel-header">
              <h2>Vocabulary Gap (&gt;40%)</h2>
            </div>
            <p className="description-text">
              The primary cause of this direct transfer failure is lexical shift: <strong>over 40% of unique tokens</strong> in the Secondary Dataset (WELFake) were never seen by the model during training on the Primary Dataset (ISOT).
            </p>
          </div>

          <div className="vocab-shift-demo" style={{ marginTop: '10px' }}>
            <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#94a3b8' }}>INTERACTIVE: Click a word below to check its domain alignment:</span>
            <div className="word-chips-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
              {wordShiftData.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedWord(item)}
                  className={`word-chip ${selectedWord?.word === item.word ? 'active' : ''} ${item.domain}`}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '500',
                    border: '1px solid var(--border-light)',
                    background: selectedWord?.word === item.word
                      ? (item.domain === 'primary' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(6, 182, 212, 0.2)')
                      : 'rgba(255, 255, 255, 0.03)',
                    color: item.domain === 'primary' ? '#c084fc' : '#22d3ee',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {item.word}
                </button>
              ))}
            </div>

            {selectedWord && (
              <div className="vocab-detail-box fade-in" style={{ marginTop: '15px', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ color: '#f8fafc', fontSize: '13px' }}>{selectedWord.word}</strong>
                  {selectedWord.domain === 'primary' ? (
                    <span className="badge badge-primary" style={{ fontSize: '9px' }}>In-Domain (ISOT)</span>
                  ) : (
                    <span className="badge badge-cyan" style={{ fontSize: '9px' }}>Out-of-Domain (WELFake)</span>
                  )}
                </div>
                <p style={{ fontSize: '11px', color: '#cbd5e1', marginTop: '8px' }}>
                  <strong>Vocabulary Source:</strong> {selectedWord.reason}
                </p>
                <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '3px' }}>
                  <strong>Transfer Impact:</strong> {selectedWord.domain === 'primary' ? 'Correctly mapped by baseline models.' : 'Triggers out-of-vocabulary degradation in unadapted baselines.'}
                </p>
              </div>
            )}
          </div>

          <div className="info-box-danger" style={{ padding: '12px', borderRadius: '10px', background: 'rgba(239, 68, 68, 0.03)', border: '1px solid rgba(239, 68, 68, 0.12)', fontSize: '11px', color: '#94a3b8' }}>
            <span style={{ fontWeight: 'bold', color: 'var(--color-danger)' }}>EXPERIMENTAL ANALYSIS:</span>
            <p style={{ marginTop: '4px' }}>
              This performance drop does not represent *Catastrophic Forgetting* (as the model has not been trained on new tasks yet), but rather exemplifies the failure of decision boundaries to generalize across drastically different distributions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrossDomainTab;
