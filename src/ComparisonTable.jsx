import React from 'react';
import './styles/comparisonTable.css';

const tableData = [
  {
    feature: 'Privacy',
    altf: 'Full',
    lease: 'Full',
    coworking: 'Low',
  },
  {
    feature: 'Leadership Cabin Included',
    altf: 'Yes',
    lease: 'Custom Fit Out Required',
    coworking: 'No',
  },
  {
    feature: 'Setup Time',
    altf: 'Ready on Day One',
    lease: 'Two to three months',
    coworking: 'Instant',
  },
  {
    feature: 'Admin and Facility Support',
    altf: 'Included',
    lease: 'Needs Separate Vendors',
    coworking: 'Shared',
  },
  {
    feature: 'Security and Access Control',
    altf: 'Yes',
    lease: 'Yes',
    coworking: 'No',
  },
  {
    feature: 'Lock-in Period',
    altf: 'One to twelve months',
    lease: 'Three years',
    coworking: 'Monthly',
  },
  {
    feature: 'Team Size Supported',
    altf: 'Ten to thirty',
    lease: 'Any',
    coworking: 'Five and below',
  },
];

const ComparisonTable = () => {
  return (
    <section className="ct-section">
      <div className="ct-container">
        <h2>Compare Your Options</h2>
        <div className="ct-table-wrapper">
          <table className="ct-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>alt.f Office Suite</th>
                <th>Traditional Lease</th>
                <th>Shared Coworking</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index}>
                  <td>{row.feature}</td>
                  <td>{row.altf}</td>
                  <td>{row.lease}</td>
                  <td>{row.coworking}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
