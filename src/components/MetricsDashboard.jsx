import { useState, useEffect } from "react";

const API = "http://localhost:8000/api";

export default function MetricsDashboard({ history }) {
  const [evalResults, setEvalResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchResults();
    // Auto-refresh every 5 seconds for live updates
    const interval = setInterval(fetchResults, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchResults = async () => {
    try {
      // Don't show loading spinner on background refreshes
      const res = await fetch(`${API}/results`);
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setEvalResults(data.tear || data);
      }
    } catch (err) {
      if (!evalResults) setError("Failed to connect to backend");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <span style={{ marginLeft: "12px", fontFamily: "var(--mono)", fontSize: "13px" }}>
          Loading system metrics...
        </span>
      </div>
    );
  }

  if (error || !evalResults) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📊</div>
        <p>{error || "No evaluation results found."}</p>
        <button className="index-btn" onClick={fetchResults} style={{ marginTop: "16px" }}>
          Retry
        </button>
      </div>
    );
  }

  // Support both old and new data formats
  const metrics = {
    em: evalResults.exact_match || evalResults.tear_optimized?.exact_match || 0,
    f1: evalResults.f1_score || evalResults.f1 || evalResults.tear_optimized?.f1 || 0,
    grounding: evalResults.grounding_score || 0,
    p_at_k: evalResults.precision_at_k || 0,
    r_at_k: evalResults.recall_at_k || 0,
    tokens: evalResults.avg_tokens_used || evalResults.tokens || evalResults.tear_optimized?.tokens || 0,
    latency: evalResults.avg_latency || evalResults.latency || evalResults.tear_optimized?.latency || 0,
    efficiency: evalResults.token_efficiency || 0
  };
  
  return (
    <div className="metrics-panel">
      <div className="panel-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 className="panel-title">TEAR System Performance</h2>
          <span className="panel-hint">Evaluation Dataset: SQuAD v2 + TriviaQA</span>
        </div>
        <button className="index-btn" onClick={fetchResults} style={{ fontSize: "12px", padding: "6px 12px" }}>
          ↻ Refresh
        </button>
      </div>

      <div className="metrics-summary-grid">
        <div className="summary-card">
          <div className="sc-value">{(metrics.em * 100).toFixed(1)}%</div>
          <div className="sc-label">Exact Match</div>
        </div>
        <div className="summary-card green">
          <div className="sc-value">{(metrics.f1 * 100).toFixed(1)}%</div>
          <div className="sc-label">F1 Score</div>
        </div>
        <div className="summary-card gold">
          <div className="sc-value">{(metrics.grounding * 100).toFixed(1)}%</div>
          <div className="sc-label">Grounding Score</div>
        </div>
        <div className="summary-card">
          <div className="sc-value">{(metrics.efficiency * 1000).toFixed(4)}</div>
          <div className="sc-label">Token Efficiency (x10³)</div>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h3 className="chart-title">Retrieval Quality (@k)</h3>
          <div className="dist-bars" style={{ marginTop: "20px" }}>
             <div className="dist-row">
                <span className="k-label" style={{ width: "120px" }}>Precision@k</span>
                <div className="dist-track">
                  <div 
                    className="dist-fill" 
                    style={{ 
                      width: `${metrics.p_at_k * 100}%`, 
                      background: "var(--amber)"
                    }}
                  ></div>
                </div>
                <span className="dist-count" style={{ width: "50px" }}>{(metrics.p_at_k * 100).toFixed(1)}%</span>
              </div>
              <div className="dist-row" style={{ marginTop: "15px" }}>
                <span className="k-label" style={{ width: "120px" }}>Recall@k</span>
                <div className="dist-track">
                  <div 
                    className="dist-fill" 
                    style={{ 
                      width: `${metrics.r_at_k * 100}%`, 
                      background: "var(--green)"
                    }}
                  ></div>
                </div>
                <span className="dist-count" style={{ width: "50px" }}>{(metrics.r_at_k * 100).toFixed(1)}%</span>
              </div>
          </div>
          <p style={{ fontSize: "11px", color: "var(--text-2)", marginTop: "24px", fontFamily: "var(--mono)" }}>
            Precision and Recall measure the accuracy of the Adaptive Hybrid Retrieval engine 
            across the evaluation set.
          </p>
        </div>

        <div className="chart-card">
          <h3 className="chart-title">System Efficiency</h3>
          <div className="metrics-summary-grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "10px", padding: 0, marginTop: "15px" }}>
             <div className="summary-card" style={{ padding: "15px" }}>
                <div className="sc-value" style={{ fontSize: "20px" }}>{metrics.latency.toFixed(2)}s</div>
                <div className="sc-label" style={{ fontSize: "10px" }}>Avg Latency</div>
             </div>
             <div className="summary-card" style={{ padding: "15px" }}>
                <div className="sc-value" style={{ fontSize: "20px" }}>{metrics.tokens.toFixed(0)}</div>
                <div className="sc-label" style={{ fontSize: "10px" }}>Avg Tokens</div>
             </div>
          </div>
          <p style={{ fontSize: "11px", color: "var(--text-2)", marginTop: "24px", fontFamily: "var(--mono)" }}>
            TEAR significantly reduces inference latency and token overhead by optimizing 
            context for every query.
          </p>
        </div>
      </div>

      <div className="history-tokens-chart">
        <h3 className="chart-title">Detailed Metric Breakdown</h3>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px", fontFamily: "var(--mono)", fontSize: "12px" }}>
          <thead>
            <tr style={{ textAlign: "left", color: "var(--text-2)", borderBottom: "1px solid var(--border)" }}>
              <th style={{ padding: "12px" }}>Performance Dimension</th>
              <th style={{ padding: "12px" }}>Value</th>
              <th style={{ padding: "12px" }}>Interpretation</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "12px", color: "var(--amber)", fontWeight: "600" }}>EXACT MATCH (EM)</td>
              <td style={{ padding: "12px" }}>{(metrics.em * 100).toFixed(2)}%</td>
              <td style={{ padding: "12px", color: "var(--text-2)" }}>Strict accuracy on factoid questions.</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "12px", color: "var(--amber)", fontWeight: "600" }}>F1 SCORE</td>
              <td style={{ padding: "12px" }}>{(metrics.f1 * 100).toFixed(2)}%</td>
              <td style={{ padding: "12px", color: "var(--text-2)" }}>Balanced precision/recall of answer tokens.</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "12px", color: "var(--amber)", fontWeight: "600" }}>GROUNDING SCORE</td>
              <td style={{ padding: "12px" }}>{(metrics.grounding * 100).toFixed(2)}%</td>
              <td style={{ padding: "12px", color: "var(--text-2)" }}>Faithfulness to retrieved context.</td>
            </tr>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "12px", color: "var(--amber)", fontWeight: "600" }}>TOKEN EFFICIENCY</td>
              <td style={{ padding: "12px" }}>{(metrics.efficiency).toFixed(6)}</td>
              <td style={{ padding: "12px", color: "var(--text-2)" }}>Accuracy points per token consumed.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
