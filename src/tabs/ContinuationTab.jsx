import React from 'react';
import { BeforeAfterChart } from '../components/CustomCharts';
import { Timer, Brain } from 'lucide-react';

const ContinuationTab = () => {
  const beforeAfterData = [
    { name: 'BERT', before: 13.77, after: 95.35 },
    { name: 'RoBERTa', before: 18.56, after: 95.52 },
    { name: 'DeBERTa', before: 19.32, after: 96.89 }
  ];

  return (
    <div className="tab-pane fade-in">
      <div className="tab-header">
        <h1 className="text-gradient-primary">Continuation Training (TAPT)</h1>
        <p className="tab-subtitle">How task-adaptive pre-training sequentially recovers target domain performance under distribution shift.</p>
      </div>

      <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '20px' }}>
        {/* Before-After Chart */}
        <div className="glass-panel">
          <div className="panel-header">
            <h2>Recovery of Cross-Domain Performance (Weighted-F1 %)</h2>
          </div>
          <p className="description-text" style={{ marginBottom: '15px' }}>
            By applying continued training (TAPT) on the target corpus, models learn unseen lexical tokens, successfully restoring classification scores from under 20% to over 95%.
          </p>
          <div style={{ marginTop: '20px' }}>
            <BeforeAfterChart data={beforeAfterData} height={320} />
          </div>
        </div>

        {/* Training Configurations Panel */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="panel-header">
              <h2>Training Configurations (Grid Search)</h2>
            </div>
            <p className="description-text" style={{ marginBottom: '15px' }}>
              The optimal continued training settings were determined by executing a parameter grid search across these hyperparameter spaces:
            </p>

            <div className="training-stats" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
              <div className="metric-row">
                <span>Optimizer:</span>
                <strong>AdamW</strong>
              </div>
              <div className="metric-row">
                <span>Learning Rates:</span>
                <strong className="text-secondary">2e-5, 3e-5, 5e-5</strong>
              </div>
              <div className="metric-row">
                <span>Max Sequence Length:</span>
                <strong>32 tokens</strong>
              </div>
              <div className="metric-row">
                <span>Batch Size:</span>
                <strong>32</strong>
              </div>
              <div className="metric-row">
                <span>Epochs:</span>
                <strong className="text-primary">2, 3, 5</strong>
              </div>
            </div>
          </div>

          <div className="info-box-success" style={{ marginTop: '20px', padding: '15px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.04)', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <Brain className="text-success" size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--color-success)' }}>Stability-Plasticity Tension:</span>
                <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>
                  This experiment demonstrates high model **plasticity** (the capability to absorb target distribution details). DeBERTa achieved the highest target score of <strong>96.89%</strong>.
                </p>
                <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>
                  Measuring source-retention (stability) under sequential training requires separate continuous learning tests (e.g., Elastic Weight Consolidation or Rehearsal).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContinuationTab;
