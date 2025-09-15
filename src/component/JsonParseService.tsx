import React, { useState, useEffect } from "react";
import {
  Copy,
  Check,
  Download,
  Upload,
  Eye,
  Code,
  FileText,
  AlertCircle,
} from "lucide-react";

export default function JsonParserService() {
  const [inputJson, setInputJson] = useState("");
  const [parsedJson, setParsedJson] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState("tree"); // 'tree', 'formatted', 'compact'
  const [isDarkMode, setIsDarkMode] = useState(true);

  const sampleJson = `{
  "users": [
    {
      "id": 1,
      "name": "김철수",
      "email": "kim@example.com",
      "profile": {
        "age": 25,
        "location": "서울",
        "interests": ["개발", "독서", "여행"]
      },
      "active": true
    },
    {
      "id": 2,
      "name": "이영희",
      "email": "lee@example.com",
      "profile": {
        "age": 30,
        "location": "부산",
        "interests": ["음악", "요리"]
      },
      "active": false
    }
  ],
  "meta": {
    "total": 2,
    "lastUpdated": "2024-01-15T10:30:00Z"
  }
}`;

  useEffect(() => {
    setInputJson(sampleJson);
    parseJson(sampleJson);
  }, []);

  const parseJson = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      setParsedJson(parsed);
      setError("");
    } catch (e) {
      setError(`JSON 파싱 오류: ${e.message}`);
      setParsedJson(null);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputJson(value);
    if (value.trim()) {
      parseJson(value);
    } else {
      setParsedJson(null);
      setError("");
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("복사 실패:", err);
    }
  };

  const downloadJson = () => {
    if (!parsedJson) return;

    const dataStr = JSON.stringify(parsedJson, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "parsed.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const loadSample = () => {
    setInputJson(sampleJson);
    parseJson(sampleJson);
  };

  const clearAll = () => {
    setInputJson("");
    setParsedJson(null);
    setError("");
  };

  const formatJson = (json, indent = 0) => {
    if (json === null) return <span className="json-null">null</span>;
    if (typeof json === "boolean")
      return <span className="json-boolean">{json.toString()}</span>;
    if (typeof json === "number")
      return <span className="json-number">{json}</span>;
    if (typeof json === "string")
      return <span className="json-string">"{json}"</span>;

    if (Array.isArray(json)) {
      if (json.length === 0) return <span className="json-bracket">[]</span>;
      return (
        <div>
          <span className="json-bracket">[</span>
          <div className="json-indent">
            {json.map((item, index) => (
              <div key={index} className="json-line">
                <span className="json-index">{index}:</span>
                <div className="json-content">
                  {formatJson(item, indent + 1)}
                  {index < json.length - 1 && (
                    <span className="json-comma">,</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <span className="json-bracket">]</span>
        </div>
      );
    }

    if (typeof json === "object") {
      const keys = Object.keys(json);
      if (keys.length === 0)
        return <span className="json-bracket">{"{}"}</span>;

      return (
        <div>
          <span className="json-bracket">{"{"}</span>
          <div className="json-indent">
            {keys.map((key, index) => (
              <div key={key} className="json-line">
                <span className="json-key">"{key}"</span>
                <span className="json-bracket">:</span>
                <div className="json-content">
                  {formatJson(json[key], indent + 1)}
                  {index < keys.length - 1 && (
                    <span className="json-comma">,</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <span className="json-bracket">{"}"}</span>
        </div>
      );
    }

    return <span>{String(json)}</span>;
  };

  const getFormattedOutput = () => {
    if (!parsedJson) return "";

    switch (viewMode) {
      case "formatted":
        return JSON.stringify(parsedJson, null, 2);
      case "compact":
        return JSON.stringify(parsedJson);
      default:
        return parsedJson;
    }
  };

  return (
    <div className={`app-container ${isDarkMode ? "dark" : "light"}`}>
      {/* Header */}
      <div className={`header ${isDarkMode ? "dark" : "light"}`}>
        <div className="header-content">
          <div className="header-left">
            <div className="logo">
              <Code className="icon-md" />
            </div>
            <div>
              <h1 className="title">JSON Parser</h1>
              <p className={`subtitle ${isDarkMode ? "dark" : "light"}`}>
                JSON 데이터를 보기 편하게 파싱하고 포맷팅하세요
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`theme-toggle ${isDarkMode ? "dark" : "light"}`}>
            {isDarkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </div>

      <div className="main-content">
        <div className="grid">
          {/* Input Section */}
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">
                <Upload className="icon" />
                JSON 입력
              </h2>
              <div className="button-group">
                <button onClick={loadSample} className="button button-primary">
                  샘플 로드
                </button>
                <button onClick={clearAll} className="button button-secondary">
                  지우기
                </button>
              </div>
            </div>

            <div className="input-container">
              <textarea
                value={inputJson}
                onChange={handleInputChange}
                placeholder="JSON 데이터를 입력하세요..."
                className={`textarea ${isDarkMode ? "dark" : "light"}`}
              />
              {error && (
                <div className="error-badge">
                  <AlertCircle className="icon" />
                  <span>오류</span>
                </div>
              )}
            </div>

            {error && (
              <div className="error-message">
                <p className="error-text">{error}</p>
              </div>
            )}
          </div>

          {/* Output Section */}
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">
                <Eye className="icon" />
                파싱 결과
              </h2>
              <div className="flex items-center space-x-2">
                <div className="view-toggle">
                  <button
                    onClick={() => setViewMode("tree")}
                    className={`view-button ${viewMode === "tree" ? "active" : `inactive ${isDarkMode ? "dark" : "light"}`}`}>
                    트리
                  </button>
                  <button
                    onClick={() => setViewMode("formatted")}
                    className={`view-button ${viewMode === "formatted" ? "active" : `inactive ${isDarkMode ? "dark" : "light"}`}`}>
                    포맷
                  </button>
                  <button
                    onClick={() => setViewMode("compact")}
                    className={`view-button ${viewMode === "compact" ? "active" : `inactive ${isDarkMode ? "dark" : "light"}`}`}>
                    압축
                  </button>
                </div>
                {parsedJson && (
                  <div className="button-group">
                    <button
                      onClick={() => copyToClipboard(getFormattedOutput())}
                      className="button button-success"
                      title="복사">
                      {copied ? (
                        <Check className="icon" />
                      ) : (
                        <Copy className="icon" />
                      )}
                    </button>
                    <button
                      onClick={downloadJson}
                      className="button button-purple"
                      title="다운로드">
                      <Download className="icon" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div
              className={`output-container ${isDarkMode ? "dark" : "light"}`}>
              {parsedJson ? (
                viewMode === "tree" ? (
                  <div className="json-tree">{formatJson(parsedJson)}</div>
                ) : (
                  <pre className="json-tree">{getFormattedOutput()}</pre>
                )
              ) : (
                <div className={`empty-state ${isDarkMode ? "dark" : "light"}`}>
                  <div>
                    <FileText className="empty-icon" />
                    <p>
                      유효한 JSON을 입력하면 여기에 파싱된 결과가 표시됩니다
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        {parsedJson && (
          <div className={`stats-container ${isDarkMode ? "dark" : "light"}`}>
            <h3 className="stats-title">통계</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <span className={`stat-label ${isDarkMode ? "dark" : "light"}`}>
                  원본 크기:
                </span>
                <span className="stat-value">{inputJson.length} chars</span>
              </div>
              <div className="stat-item">
                <span className={`stat-label ${isDarkMode ? "dark" : "light"}`}>
                  압축 크기:
                </span>
                <span className="stat-value">
                  {JSON.stringify(parsedJson).length} chars
                </span>
              </div>
              <div className="stat-item">
                <span className={`stat-label ${isDarkMode ? "dark" : "light"}`}>
                  객체 수:
                </span>
                <span className="stat-value">
                  {JSON.stringify(parsedJson).match(/\{/g)?.length || 0}
                </span>
              </div>
              <div className="stat-item">
                <span className={`stat-label ${isDarkMode ? "dark" : "light"}`}>
                  배열 수:
                </span>
                <span className="stat-value">
                  {JSON.stringify(parsedJson).match(/\[/g)?.length || 0}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
