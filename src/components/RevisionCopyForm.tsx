import { useState } from "react";
import type { Revision } from "../types/revision";

type CopyStatus = "ready" | "blocked" | "processing";

interface RevisionCopyFormProps {
  selectedRevision: Revision;
}

function RevisionCopyForm({ selectedRevision }: RevisionCopyFormProps) {

  const [status, setStatus] = useState<CopyStatus>("ready");

  const isUnlimited = selectedRevision.validUntil === null;

  const currentStatus: CopyStatus =
    isUnlimited ? "blocked" : status;

  const handleCopy = async () => {
    if (currentStatus !== "ready") return;

    setStatus("processing");

    try {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 1000);
      });

      setStatus("ready");
    } catch (error) {
      console.error("Copy failed:", error);
      setStatus("ready");
    }
  };

  return (
  <div className="copy-section">
    <div className="copy-title">
      Rev期間複写（既存Revを新しい期間へ複写）
    </div>

    <div className="copy-row">
      <label className="copy-label">
        複写元Rev:
      </label>

      <select className="copy-select" defaultValue="">
        <option value="" disabled>
          選択する
        </option>

        <option value={selectedRevision.id}>
          Rev#{selectedRevision.revisionNo}
        </option>
      </select>
    </div>

    <div className="copy-row">
      <label className="copy-label">
        複写先期間:
      </label>

      <input
        type="date"
        className="date-input"
      />

      <span>～</span>

      <input
        type="date"
        className="date-input"
      />

      <button
        className="copy-button"
        disabled={currentStatus !== "ready"}
        onClick={handleCopy}
      >
        {currentStatus === "processing" ? "処理中..." : "複写GO"}
      </button>
    </div>

    {currentStatus === "blocked" && (
      <div className="error-message" role="alert">
        無期限のRevが存在するため複写できません。先に現Revの終了日設定が必要です。
      </div>
    )}

    <div className="copy-description">
      終了日は「この日まで有効」（inclusive）。期間が既存Revと重複する場合は作成できません。
    </div>
  </div>
);
}

export default RevisionCopyForm;