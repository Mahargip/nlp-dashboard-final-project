import React, { useState } from 'react';
import { BarChart, LineChart } from '../components/CustomCharts';
import { Flame, Timer, TrendingUp, AlertCircle } from 'lucide-react';

const InDomainTab = () => {
  const [activeCurveTab, setActiveCurveTab] = useState('freeze');

  const inDomainMetrics = [
    { label: 'KNN (Baseline)', value: 90.0 },
    { label: 'Naive Bayes (Baseline)', value: 95.0 },
    { label: 'SVM (Baseline)', value: 96.0 },
    { label: 'BERT Freeze Layer', value: 92.83 },
    { label: 'BERT Full Fine-Tuning', value: 98.99 },
    { label: 'RoBERTa', value: 99.0 },
    { label: 'DeBERTa', value: 99.0 },
  ];

  // Freeze head training curve data (22 epochs, best at epoch 20 with loss 0.249)
  const freezeCurveData = [
    { epoch: 1, value: 0.554 },
    { epoch: 3, value: 0.482 },
    { epoch: 5, value: 0.421 },
    { epoch: 8, value: 0.368 },
    { epoch: 10, value: 0.332 },
    { epoch: 12, value: 0.305 },
    { epoch: 15, value: 0.281 },
    { epoch: 18, value: 0.263 },
    { epoch: 20, value: 0.249 }, // Best
    { epoch: 21, value: 0.251 },
    { epoch: 22, value: 0.253 }
  ];

  // Full Fine-Tuning curve data (epochs, best at epoch 1 with loss 0.0625)
  const fullFtCurveData = [
    { epoch: 1, value: 0.0625 }, // Best (0.0625)
    { epoch: 2, value: 0.0780 },
    { epoch: 3, value: 0.0950 },
    { epoch: 4, value: 0.115 }
  ];

  // RoBERTa training curve data (epochs, best at epoch 3 with loss 0.000171)
  const robertaCurveData = [
    { epoch: 1, value: 0.003120 },
    { epoch: 2, value: 0.001684 },
    { epoch: 3, value: 0.000171 }, // Best
    { epoch: 4, value: 0.000427 }
  ];

  // DeBERTa training curve data (epochs, best at epoch 1 with loss 0.000567)
  const debertaCurveData = [
    { epoch: 1, value: 0.000567 }, // Best
    { epoch: 2, value: 0.003673 }
  ];

  const renderActiveChart = () => {
    switch (activeCurveTab) {
      case 'freeze':
        return <LineChart data={freezeCurveData} height={280} yMin={0.2} yMax={0.6} />;
      case 'full':
        return <LineChart data={fullFtCurveData} height={280} yMin={0.05} yMax={0.15} />;
      case 'roberta':
        return <LineChart data={robertaCurveData} height={280} yMin={0.0} yMax={0.004} />;
      case 'deberta':
        return <LineChart data={debertaCurveData} height={280} yMin={0.0} yMax={0.004} />;
      default:
        return <LineChart data={freezeCurveData} height={280} yMin={0.2} yMax={0.6} />;
    }
  };

  const renderActiveStats = () => {
    switch (activeCurveTab) {
      case 'freeze':
        return (
          <>
            <div className="metric-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Timer size={16} className="text-primary" />
                <span>Training Time per Epoch:</span>
              </div>
              <strong>~33 Seconds</strong>
            </div>
            <div className="metric-row">
              <span>Best Epoch:</span>
              <strong className="text-primary">Epoch 20</strong>
            </div>
            <div className="metric-row">
              <span>Minimum Validation Loss:</span>
              <strong>0.2490</strong>
            </div>
            <div className="metric-row">
              <span>Total Time to Best Model:</span>
              <strong>~11 Minutes (20 Epochs)</strong>
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8' }}>
              * Since encoder layers are frozen, only the classifier head weights are updated, requiring more epochs (22 epochs) to converge.
            </p>
          </>
        );
      case 'full':
        return (
          <>
            <div className="metric-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Timer size={16} className="text-secondary" />
                <span>Training Time per Epoch:</span>
              </div>
              <strong>~125 Seconds</strong>
            </div>
            <div className="metric-row">
              <span>Best Epoch:</span>
              <strong className="text-secondary">Epoch 1</strong>
            </div>
            <div className="metric-row">
              <span>Minimum Validation Loss:</span>
              <strong>0.0625</strong>
            </div>
            <div className="metric-row">
              <span>Total Time to Best Model:</span>
              <strong>~2 Minutes (1 Epoch)</strong>
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8' }}>
              * Under Full Fine-Tuning, all 110M model parameters are updated. The network adapts rapidly, obtaining minimum loss at epoch 1 before beginning to overfit.
            </p>
          </>
        );
      case 'roberta':
        return (
          <>
            <div className="metric-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Timer size={16} className="text-pink" />
                <span>Training Time per Epoch:</span>
              </div>
              <strong>~212 Seconds</strong>
            </div>
            <div className="metric-row">
              <span>Best Epoch:</span>
              <strong className="text-pink">Epoch 3</strong>
            </div>
            <div className="metric-row">
              <span>Minimum Validation Loss:</span>
              <strong>0.000171</strong>
            </div>
            <div className="metric-row">
              <span>Total Time to Best Model:</span>
              <strong>~10.6 Minutes (3 Epochs)</strong>
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8' }}>
              * RoBERTa is trained with robust settings, converging to an extremely low loss of 0.000171 at Epoch 3, followed by early stopping at Epoch 4.
            </p>
          </>
        );
      case 'deberta':
        return (
          <>
            <div className="metric-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Timer size={16} className="text-cyan" />
                <span>Training Time per Epoch:</span>
              </div>
              <strong>~312 Seconds</strong>
            </div>
            <div className="metric-row">
              <span>Best Epoch:</span>
              <strong className="text-cyan">Epoch 1</strong>
            </div>
            <div className="metric-row">
              <span>Minimum Validation Loss:</span>
              <strong>0.000567</strong>
            </div>
            <div className="metric-row">
              <span>Total Time to Best Model:</span>
              <strong>~5.2 Minutes (1 Epoch)</strong>
            </div>
            <p style={{ fontSize: '11px', color: '#94a3b8' }}>
              * DeBERTa utilizes disentangled attention, allowing it to converge incredibly fast and achieve peak performance on Epoch 1, with early stopping triggered on Epoch 2.
            </p>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="tab-pane fade-in">
      <div className="tab-header">
        <h1 className="text-gradient-primary">In-Domain Results (Primary Dataset)</h1>
        <p className="tab-subtitle">Model performance evaluation on the primary dataset (ISOT Dataset) partitioned in-domain.</p>
      </div>

      <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '20px' }}>
        {/* Model performance chart */}
        <div className="glass-panel">
          <div className="panel-header">
            <h2>Model Performance (Weighted-F1 %)</h2>
          </div>
          <p className="description-text" style={{ marginBottom: '15px' }}>
            Transformer backbones (especially under Full Fine-Tuning) dominate the in-domain classification task, outperforming the traditional SVM baseline.
          </p>
          <div style={{ marginTop: '20px' }}>
            <BarChart data={inDomainMetrics} height={300} />
          </div>
        </div>

        {/* Technical notes & takeaways */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div className="panel-header">
              <h2>Key Takeaways</h2>
            </div>
            <ul className="takeaways-list" style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '12px', listStyle: 'none' }}>
              <li style={{ display: 'flex', gap: '10px' }}>
                <TrendingUp className="text-success" size={20} style={{ flexShrink: 0 }} />
                <span>
                  <strong>Full Fine-Tuning Superiority:</strong> BERT Full Fine-Tuning achieves a <strong>98.99%</strong> F1-score, performing comparably to RoBERTa (99%) and DeBERTa (99%).
                </span>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <Flame className="text-primary" size={20} style={{ flexShrink: 0 }} />
                <span>
                  <strong>Freeze vs Fine-Tune:</strong> Freezing the BERT encoder layers (BERT Freeze) yields <strong>92.83%</strong> F1, proving the strength of pre-trained embeddings, but lagging behind full updates.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <AlertCircle className="text-cyan" size={20} style={{ flexShrink: 0 }} />
                <span>
                  <strong>Strong SVM Baseline:</strong> SVM with TF-IDF features provides the strongest classical baseline at <strong>96.0%</strong>.
                </span>
              </li>
            </ul>
          </div>

          <div className="info-box-cyan" style={{ marginTop: '20px', padding: '15px', borderRadius: '12px', background: 'rgba(6, 182, 212, 0.05)', border: '1px solid rgba(6, 182, 212, 0.15)' }}>
            <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--color-accent-cyan)' }}>EVALUATION NOTE:</span>
            <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '5px' }}>
              Near-perfect in-domain scores occur because train and test splits share the same distribution. The models' resilience is truly tested under cross-domain evaluations.
            </p>
          </div>
        </div>
      </div>

      {/* Epoch training curves */}
      <div className="glass-panel" style={{ marginTop: '20px' }}>
        <div className="panel-header">
          <div className="panel-title-container">
            <h2>Training Loss Curves (Validation Loss)</h2>
          </div>
          <div className="toggle-buttons">
            <button className={`toggle-btn ${activeCurveTab === 'freeze' ? 'active' : ''}`} onClick={() => setActiveCurveTab('freeze')}>BERT Freeze</button>
            <button className={`toggle-btn ${activeCurveTab === 'full' ? 'active' : ''}`} onClick={() => setActiveCurveTab('full')}>BERT Full FT</button>
            <button className={`toggle-btn ${activeCurveTab === 'roberta' ? 'active' : ''}`} onClick={() => setActiveCurveTab('roberta')}>RoBERTa</button>
            <button className={`toggle-btn ${activeCurveTab === 'deberta' ? 'active' : ''}`} onClick={() => setActiveCurveTab('deberta')}>DeBERTa</button>
          </div>
        </div>

        <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '20px', marginTop: '15px' }}>
          <div>
            {renderActiveChart()}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', justifyContent: 'center' }}>
            {renderActiveStats()}
          </div>
        </div>
      </div>

      {/* Hyperparameters Configuration Panel */}
      <div className="glass-panel" style={{ marginTop: '20px' }}>
        <div className="panel-header">
          <h2>Hyperparameters Configuration</h2>
        </div>
        <p className="description-text" style={{ marginBottom: '15px' }}>
          The training configurations listed below were used to fine-tune the Transformer backbones, ensuring consistency and comparability across models.
        </p>
        <div className="grid-5-col" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px' }}>
          <div className="hyperparam-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.03em' }}>Optimizer</span>
            <h3 style={{ fontSize: '18px', color: '#fff', marginTop: '6px', fontWeight: 'bold' }}>AdamW</h3>
          </div>
          <div className="hyperparam-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.03em' }}>Learning Rate</span>
            <h3 style={{ fontSize: '18px', color: '#fff', marginTop: '6px', fontWeight: 'bold' }}>
              {activeCurveTab === 'freeze' ? '1e-3' : '2e-5'}
            </h3>
            <span style={{ fontSize: '10px', color: 'var(--text-secondary)', display: 'block', marginTop: '2px' }}>
              {activeCurveTab === 'freeze' ? 'Freeze Head' : 'Fine-Tuning'}
            </span>
          </div>
          <div className="hyperparam-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.03em' }}>Max Seq Length</span>
            <h3 style={{ fontSize: '18px', color: '#fff', marginTop: '6px', fontWeight: 'bold' }}>32</h3>
            <span style={{ fontSize: '10px', color: 'var(--text-secondary)', display: 'block', marginTop: '2px' }}>tokens</span>
          </div>
          <div className="hyperparam-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.03em' }}>Batch Size</span>
            <h3 style={{ fontSize: '18px', color: '#fff', marginTop: '6px', fontWeight: 'bold' }}>32</h3>
          </div>
          <div className="hyperparam-card" style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.03em' }}>Epochs</span>
            <h3 style={{ fontSize: '18px', color: '#fff', marginTop: '6px', fontWeight: 'bold' }}>
              {activeCurveTab === 'freeze' && '22'}
              {activeCurveTab === 'full' && '4 (Stopped at 1)'}
              {activeCurveTab === 'roberta' && '4 (Stopped at 3)'}
              {activeCurveTab === 'deberta' && '2 (Stopped at 1)'}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InDomainTab;
