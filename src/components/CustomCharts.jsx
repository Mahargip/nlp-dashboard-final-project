import React, { useState, useRef, useEffect } from 'react';

// Reusable Tooltip Component
const ChartTooltip = ({ active, payload, label, position }) => {
  if (!active || !payload) return null;
  return (
    <div 
      className="chart-tooltip" 
      style={{ 
        position: 'absolute', 
        left: `${position.x}px`, 
        top: `${position.y - 65}px`,
        transform: 'translateX(-50%)',
        pointerEvents: 'none',
        zIndex: 100
      }}
    >
      <div className="tooltip-inner">
        <p className="tooltip-label">{label}</p>
        {payload.map((item, idx) => (
          <p key={idx} className="tooltip-value" style={{ color: item.color }}>
            {item.name}: <strong>{item.suffix === '' ? item.value.toFixed(4) : item.value.toFixed(2)}{item.suffix !== undefined ? item.suffix : '%'}</strong>
          </p>
        ))}
      </div>
    </div>
  );
};

// 1. BarChart
export const BarChart = ({ data, height = 300, yMax = 100 }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [containerWidth, setContainerWidth] = useState(500);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const resizeObserver = new ResizeObserver((entries) => {
        if (entries[0]) {
          setContainerWidth(entries[0].contentRect.width);
        }
      });
      resizeObserver.observe(containerRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  const margin = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = Math.max(containerWidth - margin.left - margin.right, 100);
  const chartHeight = height - margin.top - margin.bottom;

  const handleMouseMove = (e, idx, label, value) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoveredIdx(idx);
    setTooltipPos({ x, y });
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
  };

  return (
    <div ref={containerRef} className="custom-chart-container" style={{ position: 'relative', width: '100%' }}>
      <svg width={containerWidth} height={height} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="barGradHover" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>

        {/* Gridlines */}
        {[0, 25, 50, 75, 100].map((val, idx) => {
          const y = margin.top + chartHeight - (val / yMax) * chartHeight;
          return (
            <g key={idx}>
              <line 
                x1={margin.left} 
                y1={y} 
                x2={margin.left + chartWidth} 
                y2={y} 
                stroke="rgba(255,255,255,0.06)" 
                strokeDasharray="4 4"
              />
              <text 
                x={margin.left - 12} 
                y={y + 4} 
                fill="#94a3b8" 
                fontSize="11" 
                textAnchor="end"
              >
                {val}%
              </text>
            </g>
          );
        })}

        {/* Axis line */}
        <line 
          x1={margin.left} 
          y1={margin.top + chartHeight} 
          x2={margin.left + chartWidth} 
          y2={margin.top + chartHeight} 
          stroke="rgba(255,255,255,0.15)"
        />

        {/* Bars */}
        {data.map((item, idx) => {
          const barWidth = Math.max((chartWidth / data.length) * 0.6, 15);
          const gap = (chartWidth / data.length) * 0.4;
          const x = margin.left + idx * (chartWidth / data.length) + gap / 2;
          const barHeight = (item.value / yMax) * chartHeight;
          const y = margin.top + chartHeight - barHeight;

          return (
            <g key={idx}>
              {/* Invisible trigger bar for easier hovering */}
              <rect
                x={x - gap / 4}
                y={margin.top}
                width={barWidth + gap / 2}
                height={chartHeight}
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onMouseMove={(e) => handleMouseMove(e, idx, item.label, item.value)}
                onMouseLeave={handleMouseLeave}
              />
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={6}
                fill={hoveredIdx === idx ? "url(#barGradHover)" : "url(#barGrad)"}
                filter={hoveredIdx === idx ? "drop-shadow(0px 0px 8px rgba(139, 92, 246, 0.4))" : ""}
                style={{ pointerEvents: 'none', transition: 'all 0.2s ease' }}
              />
              {/* Text label underneath */}
              <text
                x={x + barWidth / 2}
                y={margin.top + chartHeight + 20}
                fill={hoveredIdx === idx ? "#f8fafc" : "#94a3b8"}
                fontSize="11"
                textAnchor="middle"
                style={{ pointerEvents: 'none', transition: 'fill 0.2s' }}
              >
                {item.label}
              </text>
              {/* Metric Value above bar */}
              {barHeight > 20 && (
                <text
                  x={x + barWidth / 2}
                  y={y - 8}
                  fill="#f8fafc"
                  fontSize="10"
                  fontWeight="bold"
                  textAnchor="middle"
                  style={{ pointerEvents: 'none' }}
                >
                  {item.value.toFixed(1)}%
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <ChartTooltip 
        active={hoveredIdx !== null} 
        payload={hoveredIdx !== null ? [{ name: 'Accuracy/F1', value: data[hoveredIdx].value, color: '#a78bfa' }] : null}
        label={hoveredIdx !== null ? data[hoveredIdx].label : ''}
        position={tooltipPos}
      />
    </div>
  );
};

// 2. LineChart
export const LineChart = ({ data, height = 300, yMin = 0, yMax = 1 }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [containerWidth, setContainerWidth] = useState(500);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const resizeObserver = new ResizeObserver((entries) => {
        if (entries[0]) {
          setContainerWidth(entries[0].contentRect.width);
        }
      });
      resizeObserver.observe(containerRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  const margin = { top: 20, right: 30, bottom: 40, left: 50 };
  const chartWidth = Math.max(containerWidth - margin.left - margin.right, 100);
  const chartHeight = height - margin.top - margin.bottom;

  // Calculate coordinates
  const points = data.map((item, idx) => {
    const x = margin.left + (idx / (data.length - 1)) * chartWidth;
    const y = margin.top + chartHeight - ((item.value - yMin) / (yMax - yMin)) * chartHeight;
    return { x, y, label: `Epoch ${item.epoch}`, value: item.value };
  });

  // Create SVG path
  let pathD = '';
  if (points.length > 0) {
    pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      // Smooth curves using cubic bezier
      const cpX1 = points[i-1].x + (points[i].x - points[i-1].x) / 3;
      const cpY1 = points[i-1].y;
      const cpX2 = points[i-1].x + 2 * (points[i].x - points[i-1].x) / 3;
      const cpY2 = points[i].y;
      pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i].x} ${points[i].y}`;
    }
  }

  // Create area path under the line
  const areaD = pathD ? `${pathD} L ${points[points.length-1].x} ${margin.top + chartHeight} L ${points[0].x} ${margin.top + chartHeight} Z` : '';

  const handleMouseMove = (e) => {
    if (points.length === 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    
    // Find closest point based on X coordinate
    let closestIdx = 0;
    let minDiff = Infinity;
    points.forEach((pt, idx) => {
      const diff = Math.abs(pt.x - mouseX);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });

    setHoveredIdx(closestIdx);
    setTooltipPos({ x: points[closestIdx].x, y: points[closestIdx].y });
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
  };

  return (
    <div 
      ref={containerRef} 
      className="custom-chart-container" 
      style={{ position: 'relative', width: '100%' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <svg width={containerWidth} height={height} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Y Axis Gridlines */}
        {Array.from({ length: 5 }).map((_, idx) => {
          const val = yMin + (idx / 4) * (yMax - yMin);
          const y = margin.top + chartHeight - ((val - yMin) / (yMax - yMin)) * chartHeight;
          return (
            <g key={idx}>
              <line 
                x1={margin.left} 
                y1={y} 
                x2={margin.left + chartWidth} 
                y2={y} 
                stroke="rgba(255,255,255,0.06)" 
                strokeDasharray="4 4"
              />
              <text 
                x={margin.left - 12} 
                y={y + 4} 
                fill="#94a3b8" 
                fontSize="11" 
                textAnchor="end"
              >
                {val.toFixed(3)}
              </text>
            </g>
          );
        })}

        {/* X Axis Labels */}
        {data.filter((_, idx) => idx % Math.max(1, Math.floor(data.length / 6)) === 0).map((item, idx) => {
          const originalIdx = data.findIndex(d => d.epoch === item.epoch);
          const x = margin.left + (originalIdx / (data.length - 1)) * chartWidth;
          return (
            <g key={idx}>
              <line
                x1={x}
                y1={margin.top + chartHeight}
                x2={x}
                y2={margin.top + chartHeight + 6}
                stroke="rgba(255,255,255,0.15)"
              />
              <text
                x={x}
                y={margin.top + chartHeight + 22}
                fill="#94a3b8"
                fontSize="11"
                textAnchor="middle"
              >
                Ep {item.epoch}
              </text>
            </g>
          );
        })}

        {/* Axis lines */}
        <line 
          x1={margin.left} 
          y1={margin.top + chartHeight} 
          x2={margin.left + chartWidth} 
          y2={margin.top + chartHeight} 
          stroke="rgba(255,255,255,0.15)"
        />
        <line 
          x1={margin.left} 
          y1={margin.top} 
          x2={margin.left} 
          y2={margin.top + chartHeight} 
          stroke="rgba(255,255,255,0.15)"
        />

        {/* Area Path */}
        {areaD && <path d={areaD} fill="url(#lineGrad)" style={{ pointerEvents: 'none' }} />}

        {/* Line Path */}
        {pathD && (
          <path 
            d={pathD} 
            fill="none" 
            stroke="#8b5cf6" 
            strokeWidth="3" 
            filter="url(#glow)"
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Interactive hover line */}
        {hoveredIdx !== null && (
          <line
            x1={points[hoveredIdx].x}
            y1={margin.top}
            x2={points[hoveredIdx].x}
            y2={margin.top + chartHeight}
            stroke="rgba(139, 92, 246, 0.4)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Data Circles */}
        {points.map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.x}
            cy={pt.y}
            r={hoveredIdx === idx ? 6 : 3.5}
            fill={hoveredIdx === idx ? "#ec4899" : "#8b5cf6"}
            stroke="#110f22"
            strokeWidth="2"
            style={{ pointerEvents: 'none', transition: 'all 0.15s ease' }}
          />
        ))}
      </svg>

      <ChartTooltip 
        active={hoveredIdx !== null} 
        payload={hoveredIdx !== null ? [{ name: 'Val Loss', value: data[hoveredIdx].value, color: '#f472b6', suffix: '' }] : null}
        label={hoveredIdx !== null ? points[hoveredIdx].label : ''}
        position={tooltipPos}
      />
    </div>
  );
};

// 3. Before/After Bar Chart
export const BeforeAfterChart = ({ data, height = 320 }) => {
  const [hoveredGroup, setHoveredGroup] = useState(null); // { modelIdx, metricType }
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [containerWidth, setContainerWidth] = useState(600);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const resizeObserver = new ResizeObserver((entries) => {
        if (entries[0]) {
          setContainerWidth(entries[0].contentRect.width);
        }
      });
      resizeObserver.observe(containerRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  const margin = { top: 30, right: 30, bottom: 40, left: 50 };
  const chartWidth = Math.max(containerWidth - margin.left - margin.right, 100);
  const chartHeight = height - margin.top - margin.bottom;
  const yMax = 100;

  const handleMouseMove = (e, modelIdx, type, label, val) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHoveredGroup({ modelIdx, type });
    setTooltipPos({ x, y });
  };

  return (
    <div ref={containerRef} className="custom-chart-container" style={{ position: 'relative', width: '100%' }}>
      <svg width={containerWidth} height={height} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="beforeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
          <linearGradient id="afterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>

        {/* Gridlines */}
        {[0, 20, 40, 60, 80, 100].map((val, idx) => {
          const y = margin.top + chartHeight - (val / yMax) * chartHeight;
          return (
            <g key={idx}>
              <line 
                x1={margin.left} 
                y1={y} 
                x2={margin.left + chartWidth} 
                y2={y} 
                stroke="rgba(255,255,255,0.06)" 
                strokeDasharray="4 4"
              />
              <text 
                x={margin.left - 12} 
                y={y + 4} 
                fill="#94a3b8" 
                fontSize="11" 
                textAnchor="end"
              >
                {val}%
              </text>
            </g>
          );
        })}

        {/* Axis line */}
        <line 
          x1={margin.left} 
          y1={margin.top + chartHeight} 
          x2={margin.left + chartWidth} 
          y2={margin.top + chartHeight} 
          stroke="rgba(255,255,255,0.15)"
        />

        {/* Model Groups */}
        {data.map((model, modelIdx) => {
          const groupWidth = chartWidth / data.length;
          const groupX = margin.left + modelIdx * groupWidth;
          
          const barWidth = Math.max(groupWidth * 0.3, 20);
          const gap = groupWidth * 0.1;
          
          const beforeX = groupX + groupWidth * 0.15;
          const afterX = beforeX + barWidth + gap;

          const beforeH = (model.before / yMax) * chartHeight;
          const beforeY = margin.top + chartHeight - beforeH;

          const afterH = (model.after / yMax) * chartHeight;
          const afterY = margin.top + chartHeight - afterH;

          const isBeforeHovered = hoveredGroup?.modelIdx === modelIdx && hoveredGroup?.type === 'before';
          const isAfterHovered = hoveredGroup?.modelIdx === modelIdx && hoveredGroup?.type === 'after';

          return (
            <g key={modelIdx}>
              {/* BEFORE Bar */}
              <rect
                x={beforeX}
                y={beforeY}
                width={barWidth}
                height={beforeH}
                rx={4}
                fill="url(#beforeGrad)"
                filter={isBeforeHovered ? "drop-shadow(0px 0px 8px rgba(244, 63, 94, 0.5))" : ""}
                style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseMove={(e) => handleMouseMove(e, modelIdx, 'before', model.name, model.before)}
                onMouseLeave={() => setHoveredGroup(null)}
              />
              <text
                x={beforeX + barWidth / 2}
                y={beforeY - 8}
                fill="#f43f5e"
                fontSize="10"
                fontWeight="600"
                textAnchor="middle"
                style={{ pointerEvents: 'none' }}
              >
                {model.before.toFixed(1)}%
              </text>

              {/* AFTER Bar */}
              <rect
                x={afterX}
                y={afterY}
                width={barWidth}
                height={afterH}
                rx={4}
                fill="url(#afterGrad)"
                filter={isAfterHovered ? "drop-shadow(0px 0px 8px rgba(16, 185, 129, 0.5))" : ""}
                style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseMove={(e) => handleMouseMove(e, modelIdx, 'after', model.name, model.after)}
                onMouseLeave={() => setHoveredGroup(null)}
              />
              <text
                x={afterX + barWidth / 2}
                y={afterY - 8}
                fill="#10b981"
                fontSize="10"
                fontWeight="600"
                textAnchor="middle"
                style={{ pointerEvents: 'none' }}
              >
                {model.after.toFixed(1)}%
              </text>

              {/* Group X Label */}
              <text
                x={groupX + groupWidth / 2}
                y={margin.top + chartHeight + 24}
                fill="#f8fafc"
                fontSize="12"
                fontWeight="600"
                textAnchor="middle"
              >
                {model.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legends */}
      <div className="chart-legends" style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '15px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: 'linear-gradient(to bottom, #f43f5e, #991b1b)' }}></span>
          <span style={{ fontSize: '12px', color: '#94a3b8' }}>Before Adaptation (Direct Transfer)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: 'linear-gradient(to bottom, #10b981, #047857)' }}></span>
          <span style={{ fontSize: '12px', color: '#94a3b8' }}>After Continuation Training (TAPT)</span>
        </div>
      </div>

      <ChartTooltip 
        active={hoveredGroup !== null}
        payload={hoveredGroup !== null ? [{
          name: hoveredGroup.type === 'before' ? 'Before F1' : 'After F1',
          value: hoveredGroup.type === 'before' ? data[hoveredGroup.modelIdx].before : data[hoveredGroup.modelIdx].after,
          color: hoveredGroup.type === 'before' ? '#f43f5e' : '#10b981'
        }] : null}
        label={hoveredGroup !== null ? data[hoveredGroup.modelIdx].name : ''}
        position={tooltipPos}
      />
    </div>
  );
};
