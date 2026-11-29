import type { Revision } from "../types/revision";

interface RevisionSelectorProps {
  revisions: Revision[];
  selectedRevision: Revision;
  onRevisionChange: (revision: Revision) => void;
}

function RevisionSelector({
  revisions,
  selectedRevision,
  onRevisionChange,
}: RevisionSelectorProps) {
  return (
    <section className="revision-panel">
      <div className="revision-notice-title">
        料金表Rev（正本）管理に移行中
      </div>

      <div className="revision-notice">
        料金の正式な修正は「料金表Rev」で行って下さい。
        下表（旧料金マスタ）の編集・保存・CSV取込は無効です。
        料金変更はRev画面または管理者（管理TSQL）で実施してください。
      </div>

      <div className="revision-row">
        <span className="revision-label">料金表Rev:</span>

        <select
          className="revision-select"
          value={selectedRevision.id}
          onChange={(event) => {
            const revision = revisions.find(
              (item) => item.id === Number(event.target.value)
            );

            if (revision) {
              onRevisionChange(revision);
            }
          }}
        >
          {revisions.map((revision) => (
            <option key={revision.id} value={revision.id}>
              Rev#{revision.revisionNo}: {revision.validFrom} ～{" "}
              {revision.validUntil ?? "無期限"}
            </option>
          ))}
        </select>

        <button className="detail-button" disabled>
          明細追加（準備中）
        </button>
      </div>

      <div className="applicable-period">
        適用期間:{" "}
        <strong>
          {selectedRevision.validFrom} ～{" "}
          {selectedRevision.validUntil ?? "無期限"}
        </strong>
      </div>
    </section>
  );
}

export default RevisionSelector;