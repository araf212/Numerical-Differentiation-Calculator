import { CalculationResult } from '../types';

/**
 * Triggers standard browser print dialog tailored for presentation and report export.
 */
export function printReport(): void {
  window.print();
}

/**
 * Downloads the current calculation result and difference table as a CSV file.
 */
export function downloadCSV(result: CalculationResult): void {
  let csvContent = 'data:text/csv;charset=utf-8,';

  // Metadata
  csvContent += `Method,Newton ${result.method === 'forward' ? 'Forward' : 'Backward'} Difference Method\n`;
  csvContent += `Derivative Order,${result.order === 1 ? '1st Derivative f\'(x)' : '2nd Derivative f\'\'(x)'}\n`;
  csvContent += `Target X,${result.targetX}\n`;
  csvContent += `Step Size h,${result.h}\n`;
  csvContent += `Dimensionless u/v,${result.u.toFixed(6)}\n`;
  csvContent += `Calculated Derivative,${result.derivativeValue.toFixed(6)}\n\n`;

  // Difference Table
  csvContent += 'DIFFERENCE TABLE\n';
  csvContent += 'x,' + result.tableHeaders.slice(1).join(',') + '\n';

  result.points.forEach((pt, rowIdx) => {
    let rowStr = `${pt.x},${pt.y}`;
    for (let col = 1; col < result.points.length - rowIdx; col++) {
      const val = result.differenceTable[rowIdx][col];
      rowStr += `,${val !== undefined ? val.toFixed(6) : ''}`;
    }
    csvContent += rowStr + '\n';
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `numerical_differentiation_${result.method}_x${result.targetX}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Formats calculation summary as plain text for clipboard copy.
 */
export function copyResultSummary(result: CalculationResult): string {
  const isForward = result.method === 'forward';
  let summary = `========================================================\n`;
  summary += `NUMERICAL DIFFERENTIATION CALCULATION REPORT\n`;
  summary += `========================================================\n`;
  summary += `Method: Newton ${isForward ? 'Forward' : 'Backward'} Difference Method\n`;
  summary += `Order: ${result.order === 1 ? '1st Derivative f\'(x)' : '2nd Derivative f\'\'(x)'}\n`;
  summary += `Target X: ${result.targetX}\n`;
  summary += `Step Size h: ${result.h}\n`;
  summary += `Base Point: ${result.baseX}\n`;
  summary += `Param ${isForward ? 'u' : 'v'}: ${result.u.toFixed(6)}\n`;
  summary += `--------------------------------------------------------\n`;
  summary += `RESULT: f${result.order === 1 ? '\'' : '\'\'"'} (${result.targetX}) = ${result.derivativeValue.toFixed(6)}\n`;
  summary += `1st Derivative f'(${result.targetX}): ${result.firstDerivativeValue.toFixed(6)}\n`;
  summary += `2nd Derivative f''(${result.targetX}): ${result.secondDerivativeValue.toFixed(6)}\n`;
  summary += `Execution Time: ${result.executionTimeMs} ms\n`;
  summary += `========================================================\n`;

  navigator.clipboard.writeText(summary);
  return summary;
}
