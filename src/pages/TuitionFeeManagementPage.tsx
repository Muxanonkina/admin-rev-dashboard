import { useState } from "react";

import RevisionSelector from "../components/RevisionSelector";
import RevisionCopyForm from "../components/RevisionCopyForm";

import type { Revision,RevisionId } from "../types/revision";

const revisions: Revision[] = [
  {
    id: 1 as RevisionId,
    revisionNo: 1,
    validFrom: "2026-01-01",
    validUntil: "2026-06-30",
  },
  {
    id: 2 as RevisionId,
    revisionNo: 2,
    validFrom: "2026-07-01",
    validUntil: null,
  },
];

function TuitionFeeManagementPage() {
  const [selectedRevision, setSelectedRevision] = useState<Revision>(
    revisions[1],
  );

  return (
    <main className="dashboard">
      <div className="dashboard-content">
              <RevisionSelector
        revisions={revisions}
        selectedRevision={selectedRevision}
        onRevisionChange={setSelectedRevision}
      />

      <RevisionCopyForm
        selectedRevision={selectedRevision}
      />
      <section className="fee-panel">
  <div className="affiliation-row">
    <label>所属:</label>

    <select className="affiliation-select" defaultValue="A">
      <option value="A">A</option>
    </select>
  </div>

  <table className="fee-table">
    <thead>
      <tr>
        <th>回数:</th>
        <th>授業料:</th>
        <th>特別料1:</th>
        <th>特別料2:</th>
        <th>休校料:</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>1</td>
        <td>7,480</td>
        <td>3,740</td>
        <td>5,900</td>
        <td>2,200</td>
      </tr>

      <tr>
        <td>2</td>
        <td>9,680</td>
        <td>7,480</td>
        <td>7,700</td>
        <td>2,200</td>
      </tr>

      <tr>
        <td>3</td>
        <td>11,550</td>
        <td>7,480</td>
        <td>9,240</td>
        <td>2,200</td>
      </tr>
    </tbody>
  </table>

  <div className="fee-actions">
    <button className="action-button">
      一覧表示
    </button>

    <div className="fee-actions-right">
      <button className="action-button">戻る</button>
      <button className="action-button">保存</button>
    </div>
  </div>
</section>
      </div>

    </main>
  );
}

export default TuitionFeeManagementPage;

