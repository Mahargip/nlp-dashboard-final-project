import React, { useState } from 'react';
import { Play, Sparkles, RefreshCw, HelpCircle } from 'lucide-react';

const PlaygroundTab = () => {
  const [headline, setHeadline] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const presets = [
    {
      text: "Trump claims election was rigged in new White House speech",
      type: "primary",
      category: "In-Domain (Politics)",
      actual: "Fake"
    },
    {
      text: "Senate passes new bipartisan infrastructure bill after long debate",
      type: "primary",
      category: "In-Domain (Politics)",
      actual: "Real"
    },
    {
      text: "COVID-19 vaccine contains microchips to track citizens, claims viral video",
      type: "secondary",
      category: "Out-of-Domain (Health / COVID)",
      actual: "Fake"
    },
    {
      text: "Viral Twitter post claims Pfizer vaccine changes human DNA overnight",
      type: "secondary",
      category: "Out-of-Domain (Social / COVID)",
      actual: "Fake"
    }
  ];

  const handlePresetClick = (presetText) => {
    setHeadline(presetText);
    setResults(null);
  };

  const simulateWordPiece = (text) => {
    // Basic simulation of WordPiece tokenization
    return text.toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, " $& ") // Separate punctuation
      .split(/\s+/)
      .filter(Boolean)
      .flatMap(word => {
        if (word === 'rigged') return ['rig', '##ed'];
        if (word === 'vaccine') return ['vac', '##cine'];
        if (word === 'vaccines') return ['vac', '##cine', '##s'];
        if (word === 'covid-19' || word === 'covid') return ['co', '##vid', '-', '19'];
        if (word === 'pfizer') return ['pfi', '##zer'];
        if (word === 'infrastructure') return ['infra', '##structure'];
        if (word === 'bipartisan') return ['bi', '##parti', '##san'];
        if (word === 'coronavirus') return ['corona', '##virus'];
        if (word.length > 7 && !word.startsWith('##')) {
          const mid = Math.floor(word.length / 2);
          return [word.slice(0, mid), '##' + word.slice(mid)];
        }
        return [word];
      });
  };

  const checkDomainShiftWords = (text) => {
    const outOfDomainKeywords = ['covid', 'vaccine', 'corona', 'pfizer', 'lockdown', 'fauci', 'twitter', 'slang', 'viral', 'dna', 'microchip', 'virus', 'pandemic'];
    const words = text.toLowerCase().split(/\W+/);
    return words.filter(word => outOfDomainKeywords.includes(word));
  };

  const runAnalysis = () => {
    if (!headline.trim()) return;
    setAnalyzing(true);
    setResults(null);

    setTimeout(() => {
      const lower = headline.toLowerCase();
      const tokens = simulateWordPiece(headline);
      const shiftWords = checkDomainShiftWords(headline);
      const isShift = shiftWords.length > 0;

      // Determine label based on keywords
      let isFake = false;
      if (lower.includes('rigged') || lower.includes('microchip') || lower.includes('dna') || lower.includes('claims') || lower.includes('hoax') || lower.includes('conspiracy') || lower.includes('leak') || lower.includes('secret')) {
        isFake = true;
      }

      // Model Predictions Simulation
      let svmPred = isFake ? "Fake" : "Real";
      let svmConf = 90 + Math.random() * 8;
      if (isShift) {
        svmPred = "Real"; // Fails
        svmConf = 50 + Math.random() * 10;
      }

      let bertBeforePred = isFake ? "Fake" : "Real";
      let bertBeforeConf = 95 + Math.random() * 4;
      if (isShift) {
        bertBeforePred = isFake ? "Real" : "Fake"; // Fails
        bertBeforeConf = 80 + Math.random() * 12;
      }

      let bertAfterPred = isFake ? "Fake" : "Real";
      let bertAfterConf = 94 + Math.random() * 5;

      setResults({
        tokens,
        shiftWords,
        isShift,
        svm: { prediction: svmPred, confidence: svmConf, success: isShift ? false : true },
        bertBefore: { prediction: bertBeforePred, confidence: bertBeforeConf, success: isShift ? false : true },
        bertAfter: { prediction: bertAfterPred, confidence: bertAfterConf, success: true }
      });
      setAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="tab-pane fade-in">
      <div className="tab-header">
        <h1 className="text-gradient-primary">Interactive Headline Playground</h1>
        <p className="tab-subtitle">Simulate how baseline models, unadapted BERT, and target-adapted BERT models classify custom news headlines.</p>
      </div>

      <div className="grid-2-col" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '20px' }}>
        {/* Input area & presets */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h2>Enter News Headline (English)</h2>
          
          <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <textarea
              className="headline-textarea"
              placeholder="Type or paste news headline here..."
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              rows={3}
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-light)',
                borderRadius: '12px',
                padding: '12px',
                color: '#fff',
                fontFamily: 'var(--font-primary)',
                fontSize: '14px',
                resize: 'none',
                outline: 'none',
                transition: 'border-color 0.2s',
                width: '100%'
              }}
            />
            <button
              onClick={runAnalysis}
              disabled={analyzing || !headline.trim()}
              className="analyze-btn"
              style={{
                background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                padding: '12px',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                opacity: headline.trim() ? 1 : 0.5,
                transition: 'all 0.2s'
              }}
            >
              {analyzing ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  Analyzing Headline...
                </>
              ) : (
                <>
                  <Play size={18} />
                  Analyze Headline
                </>
              )}
            </button>
          </div>

          <div className="presets-section">
            <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#94a3b8' }}>PRESET EXAMPLES:</span>
            <div className="presets-list" style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePresetClick(preset.text)}
                  className="preset-item-btn"
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border-light)',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '12px',
                    color: '#e2e8f0',
                    transition: 'all 0.2s',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px'
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    "{preset.text}"
                  </span>
                  <span className={`badge ${preset.type === 'primary' ? 'badge-primary' : 'badge-cyan'}`} style={{ fontSize: '9px', flexShrink: 0 }}>
                    {preset.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results area */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '350px' }}>
          {!results && !analyzing && (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              <HelpCircle size={48} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
              <p style={{ fontSize: '14px' }}>Enter a news headline or select a preset example to evaluate.</p>
            </div>
          )}

          {analyzing && (
            <div style={{ textAlign: 'center', color: '#a78bfa' }}>
              <div className="spinner-glow" style={{ margin: '0 auto 15px' }}></div>
              <p style={{ fontSize: '14px' }}>Extracting WordPiece tokens...</p>
              <p style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>Evaluating BERT vocabulary mappings and running inference...</p>
            </div>
          )}

          {results && (
            <div className="results-content fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <h2>Prediction Analysis Results</h2>

              {/* WordPiece Tokenizer output */}
              <div className="token-output-box" style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: 'bold' }}>WORDPIECE TOKENS ([CLS] ... [SEP]):</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                  <span className="token cls">[CLS]</span>
                  {results.tokens.map((token, idx) => (
                    <span key={idx} className="token">{token}</span>
                  ))}
                  <span className="token sep">[SEP]</span>
                </div>
              </div>

              {/* Domain shift details */}
              {results.isShift && (
                <div className="shift-indicator-box" style={{ background: 'rgba(6, 182, 212, 0.05)', border: '1px solid rgba(6, 182, 212, 0.15)', padding: '10px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Sparkles className="text-cyan animate-pulse" size={20} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '11px', color: '#22d3ee' }}>
                    <strong>Domain Shift Detected:</strong> Keywords <strong>({results.shiftWords.join(', ')})</strong> are WELFake-specific terms triggering out-of-domain vocabulary shift.
                  </span>
                </div>
              )}

              {/* Simulation cards for three stages */}
              <div className="models-predictions-list" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '5px' }}>
                
                {/* 1. SVM */}
                <div className={`pred-item-row ${results.svm.success ? 'success' : 'fail'}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'rgba(255,255,255,0.01)' }}>
                  <div>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#cbd5e1' }}>1. SVM (TF-IDF Baseline)</span>
                    <p style={{ fontSize: '10px', color: '#64748b' }}>Traditional ML - Unadapted</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`pred-badge ${results.svm.prediction}`} style={{ fontSize: '11px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px', background: results.svm.prediction === 'Fake' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)', color: results.svm.prediction === 'Fake' ? 'var(--color-danger)' : 'var(--color-success)' }}>
                      {results.svm.prediction}
                    </span>
                    <span style={{ fontSize: '10px', color: '#94a3b8', display: 'block', marginTop: '3px' }}>
                      {results.svm.confidence.toFixed(1)}% Conf
                    </span>
                  </div>
                </div>

                {/* 2. BERT Before */}
                <div className={`pred-item-row ${results.bertBefore.success ? 'success' : 'fail'}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'rgba(255,255,255,0.01)' }}>
                  <div>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#cbd5e1' }}>2. BERT (Before Continuation)</span>
                    <p style={{ fontSize: '10px', color: '#64748b' }}>Fine-tuned on Primary Dataset only</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`pred-badge ${results.bertBefore.prediction}`} style={{ fontSize: '11px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px', background: results.bertBefore.prediction === 'Fake' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)', color: results.bertBefore.prediction === 'Fake' ? 'var(--color-danger)' : 'var(--color-success)' }}>
                      {results.bertBefore.prediction}
                    </span>
                    <span style={{ fontSize: '10px', color: '#94a3b8', display: 'block', marginTop: '3px' }}>
                      {results.bertBefore.confidence.toFixed(1)}% Conf
                    </span>
                  </div>
                </div>

                {/* 3. BERT After */}
                <div className="pred-item-row success highlight" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(139, 92, 246, 0.3)', background: 'rgba(139, 92, 246, 0.05)', boxShadow: '0 0 10px rgba(139, 92, 246, 0.08)' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#fff' }}>3. BERT (After Continuation)</span>
                      <Sparkles size={12} className="text-primary" />
                    </div>
                    <p style={{ fontSize: '10px', color: '#a78bfa' }}>Sequential Task-Adaptive Pre-training (TAPT) - ADAPTED</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`pred-badge ${results.bertAfter.prediction}`} style={{ fontSize: '11px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px', background: results.bertAfter.prediction === 'Fake' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)', color: results.bertAfter.prediction === 'Fake' ? '#f87171' : '#34d399' }}>
                      {results.bertAfter.prediction}
                    </span>
                    <span style={{ fontSize: '10px', color: '#c084fc', display: 'block', marginTop: '3px', fontWeight: '500' }}>
                      {results.bertAfter.confidence.toFixed(1)}% Conf
                    </span>
                  </div>
                </div>

              </div>

              {/* Explain results */}
              <p style={{ fontSize: '11px', color: '#94a3b8', lineHeight: '1.4' }}>
                {results.isShift ? (
                  <span>
                    <strong>ANALYSIS:</strong> Because the headline contains new-domain vocabulary, <strong>SVM</strong> and <strong>BERT (Before Adaptation)</strong> fail to model context mapping and classify incorrectly. In contrast, <strong>BERT (After Continuation)</strong> succeeds due to its updated target domain word-representations.
                  </span>
                ) : (
                  <span>
                    <strong>ANALYSIS:</strong> Since the headline belongs to the standard politics distribution from the source domain, all three models map it correctly with high confidence.
                  </span>
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaygroundTab;
