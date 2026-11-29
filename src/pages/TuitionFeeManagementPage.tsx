import { useState } from "react";

import RevisionSelector from "../components/RevisionSelector";
import RevisionCopyForm from "../components/RevisionCopyForm";

import type {
  Revision,
  RevisionId,
  RegularClassId,
  FeeDetail,
} from "../types/revision";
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
// Mock tuition fee details for demonstration purposes.
const feeDetails: FeeDetail[] = [
  // Revision 1
  {
    id: 1,
    revisionId: 1 as RevisionId,
    regularClassId: 101 as RegularClassId,
    times: 1,
    tuitionFee: 7480,
    specialFee1: 3740,
    specialFee2: 5900,
    suspensionFee: 2200,
  },
  {
    id: 2,
    revisionId: 1 as RevisionId,
    regularClassId: 101 as RegularClassId,
    times: 2,
    tuitionFee: 9680,
    specialFee1: 7480,
    specialFee2: 7700,
    suspensionFee: 2200,
  },

  // Revision 2
  {
    id: 3,
    revisionId: 2 as RevisionId,
    regularClassId: 101 as RegularClassId,
    times: 1,
    tuitionFee: 7980,
    specialFee1: 3940,
    specialFee2: 6100,
    suspensionFee: 2300,
  },
  {
    id: 4,
    revisionId: 2 as RevisionId,
    regularClassId: 101 as RegularClassId,
    times: 2,
    tuitionFee: 9980,
    specialFee1: 7680,
    specialFee2: 7900,
    suspensionFee: 2300,
  },
];

function TuitionFeeManagementPage() {
  const [selectedRevision, setSelectedRevision] = useState<Revision>(
    revisions[1],
  );
  const selectedFeeDetails = feeDetails.filter(
  (detail) => detail.revisionId === selectedRevision.id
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
  {selectedFeeDetails.map((detail) => (
    <tr key={detail.id}>
      <td>{detail.times}</td>
      <td>{detail.tuitionFee.toLocaleString()}</td>
      <td>{detail.specialFee1.toLocaleString()}</td>
      <td>{detail.specialFee2.toLocaleString()}</td>
      <td>{detail.suspensionFee.toLocaleString()}</td>
    </tr>
  ))}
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

