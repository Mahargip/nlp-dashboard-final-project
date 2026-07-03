import React from 'react';
import { Database, ShieldAlert, Award, ArrowRight, Settings, Cpu, Layers } from 'lucide-react';
import StatCard from '../components/StatCard';

const OverviewTab = () => {
  return (
    <div className="tab-pane fade-in">
      <div className="tab-header">
        <h1 className="text-gradient-primary">Research Overview</h1>
        <p className="tab-subtitle">Cross-Domain Fake News Detection Headline Using BERT Continuation Training</p>
      </div>

      {/* Highlights grid */}
      <div className="stats-grid">
        <StatCard 
          title="Total Data Samples" 
          value="> 110,000" 
          unit="Headlines" 
          subtext="Combined ISOT & WELFake Datasets"
          icon={Database}
          variant="primary"
        />
        <StatCard 
          title="Best In-Domain Accuracy" 
          value="99.0" 
          unit="%" 
          subtext="RoBERTa & DeBERTa on ISOT"
          icon={Award}
          variant="cyan"
        />
        <StatCard 
          title="Cross-Domain F1 (Post-TAPT)" 
          value="96.89" 
          unit="%" 
          subtext="DeBERTa after Continuation Training"
          icon={ShieldAlert}
          variant="pink"
        />
      </div>

      {/* System Flowchart & Pipeline Panel */}
      <div className="glass-panel" style={{ marginTop: '20px' }}>
        <div className="panel-header">
          <h2>System Design & Pipeline Architecture</h2>
        </div>
        <p className="description-text" style={{ marginBottom: '20px' }}>
          This system implements a comprehensive pipeline that contrasts traditional statistical NLP baselines with advanced deep learning Transformer architectures to evaluate transferability under severe domain shifts.
        </p>
        
        <div className="flowchart">
          <div className="flowchart-row">
            <div className="flow-node highlight">
              <h4>1. Raw Input Data</h4>
              <p style={{ fontSize: '10px', color: '#94a3b8' }}>News Headlines (Title) & Labels (Binary: 0=Real, 1=Fake)</p>
            </div>
            <div className="flow-arrow"><ArrowRight size={20} /></div>
            <div className="flow-node highlight">
              <h4>2. Text Pre-processing</h4>
              <p style={{ fontSize: '10px', color: '#94a3b8' }}>Lowercasing, cleaning URLs, punctuation removal</p>
            </div>
            <div className="flow-arrow"><ArrowRight size={20} /></div>
            <div className="flow-node highlight">
              <h4>3. Data Splitting</h4>
              <p style={{ fontSize: '10px', color: '#94a3b8' }}>Train (70%) | Val (15%) | Test (15%) partitioned beforehand to prevent leakage</p>
            </div>
          </div>

          <div className="flow-arrow vertical" style={{ margin: '10px 0' }}><ArrowRight size={20} /></div>

          <div className="flowchart-row">
            <div className="flow-panel-group">
              <span className="group-label">Statistical Pathway (Baselines)</span>
              <div className="flowchart-row">
                <div className="flow-node">
                  <h4>4a. TF-IDF Encoding</h4>
                  <p style={{ fontSize: '10px', color: '#94a3b8' }}>Extract word frequency matrices (fit only on training set)</p>
                </div>
                <div className="flow-arrow"><ArrowRight size={20} /></div>
                <div className="flow-node">
                  <h4>5a. Baseline Models</h4>
                  <p style={{ fontSize: '10px', color: '#94a3b8' }}>K-Nearest Neighbors, Naive Bayes, Linear SVM</p>
                </div>
              </div>
            </div>

            <div style={{ width: '30px' }}></div>

            <div className="flow-panel-group highlight">
              <span className="group-label">Deep Learning Pathway (Transformers)</span>
              <div className="flowchart-row">
                <div className="flow-node highlight">
                  <h4>4b. WordPiece Tokenizer</h4>
                  <p style={{ fontSize: '10px', color: '#94a3b8' }}>Generate input IDs and attention masks (max_length=32)</p>
                </div>
                <div className="flow-arrow"><ArrowRight size={20} /></div>
                <div className="flow-node highlight">
                  <h4>5b. Transformer Models</h4>
                  <p style={{ fontSize: '10px', color: '#94a3b8' }}>BERT-Base-Uncased, RoBERTa, DeBERTa</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flow-arrow vertical" style={{ margin: '10px 0' }}><ArrowRight size={20} /></div>

          <div className="flowchart-row">
            <div className="flow-node highlight">
              <h4>6. Sequential Domain Adaptation (TAPT)</h4>
              <p style={{ fontSize: '10px', color: '#94a3b8' }}>Continuation training on the secondary target dataset using checkpoints saved from the primary dataset</p>
            </div>
            <div className="flow-arrow"><ArrowRight size={20} /></div>
            <div className="flow-node highlight">
              <h4>7. Multi-Metric Evaluation</h4>
              <p style={{ fontSize: '10px', color: '#94a3b8' }}>Calculate Precision, Recall, and F1-score from the Confusion Matrix</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Pipeline Breakdown */}
      <div className="glass-panel" style={{ marginTop: '20px' }}>
        <div className="panel-header">
          <h2>Technical Pipeline Details</h2>
        </div>
        <div className="grid-3-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginTop: '10px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Settings className="text-primary" size={18} />
              <h3 style={{ fontSize: '14px' }}>Data Preprocessing & Splitting</h3>
            </div>
            <p className="description-text" style={{ fontSize: '12px', textAlign: 'justify' }}>
              Headlines undergo standardized text cleaning. All tokens are lowercased, and punctuation and URLs are removed to reduce lexical sparsity. To enforce evaluation integrity, data splitting (70% Train, 15% Val, 15% Test) is performed *before* text processing and vectorizer fitting, eliminating the risk of data leakage.
            </p>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Layers className="text-cyan" size={18} />
              <h3 style={{ fontSize: '14px' }}>Embeddings & Tokenization</h3>
            </div>
            <p className="description-text" style={{ fontSize: '12px', textAlign: 'justify' }}>
              We extract features using Scikit-Learn's default TF-IDF Vectorizer for baseline models. For Transformer backbones, text is converted into segment and position embeddings via WordPiece tokenization. We select a `max_sequence_length` of 32, based on the empirical text length distribution peaking at ~15 words, capturing all sentence boundaries efficiently.
            </p>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Cpu className="text-pink" size={18} />
              <h3 style={{ fontSize: '14px' }}>Adaptive Transfer Learning (TAPT)</h3>
            </div>
            <p className="description-text" style={{ fontSize: '12px', textAlign: 'justify' }}>
              Sequential transfer learning (Task-Adaptive Pre-training) is applied. Rather than training models from scratch, we initialize the backbones with the best-performing weights from the primary dataset (ISOT) and continue training on the secondary shifted dataset (WELFake). This process adapts vocabulary layers to the target domain while mitigating catastrophic forgetting.
            </p>
          </div>
        </div>
      </div>

      {/* Dataset Details Panel */}
      <div className="grid-2-col" style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Primary Dataset (ISOT) */}
        <div className="glass-panel">
          <div className="panel-header-sub">
            <h3>Primary Dataset (ISOT)</h3>
            <span className="badge badge-primary">Source Domain</span>
          </div>
          <p className="description-text">Formal US political and world news, utilizing standard vocabulary and structured reporting styles.</p>
          <div className="dataset-stats-metric">
            <div className="metric-row">
              <span>Total Samples</span>
              <strong>~40,000 titles</strong>
            </div>
            <div className="metric-row">
              <span>Class Distribution (Real vs Fake)</span>
              <span>52.3% Real / 47.7% Fake</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar fill-real" style={{ width: '52.3%' }} title="Real: 52.3%"></div>
              <div className="progress-bar fill-fake" style={{ width: '47.7%' }} title="Fake: 47.7%"></div>
            </div>
            <div className="progress-labels">
              <span className="text-success">Real (52.3%)</span>
              <span className="text-danger">Fake (47.7%)</span>
            </div>
          </div>
        </div>

        {/* Secondary Dataset (WELFake) */}
        <div className="glass-panel">
          <div className="panel-header-sub">
            <h3>Secondary Dataset (WELFake)</h3>
            <span className="badge badge-cyan">Target Domain (Shifted)</span>
          </div>
          <p className="description-text">Diverse mixture of news sources containing late-timeline terminology, COVID-19 health information, and informal styles.</p>
          <div className="dataset-stats-metric">
            <div className="metric-row">
              <span>Total Samples</span>
              <strong>&gt;70,000 titles</strong>
            </div>
            <div className="metric-row">
              <span>Class Distribution (Real vs Fake)</span>
              <span>~50% Real / ~50% Fake</span>
            </div>
            <div className="progress-bar-container">
              <div className="progress-bar fill-real" style={{ width: '50%' }} title="Real: 50%"></div>
              <div className="progress-bar fill-fake" style={{ width: '50%' }} title="Fake: 50%"></div>
            </div>
            <div className="progress-labels">
              <span className="text-success">Real (~50%)</span>
              <span className="text-danger">Fake (~50%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;
