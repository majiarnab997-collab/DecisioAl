import Papa from 'papaparse';

/**
 * Keywords for auto-detecting "Lower is Better" criteria
 */
const LOWER_KEYWORDS = [
  'fee',
  'fees',
  'cost',
  'price',
  'expense',
  'debt',
  'budget',
  'risk',
  'latency',
  'delay',
  'error',
  'defect',
  'tax',
  'rent',
  'fuel',
  'weight_kg',
  'downtime',
  'churn',
];

/**
 * Infer whether a criterion is "higher is better" or "lower is better" based on its name
 */
export function inferCriterionDirection(name = '') {
  const lowerName = String(name || '').toLowerCase().trim();
  for (const keyword of LOWER_KEYWORDS) {
    if (lowerName.includes(keyword)) {
      return 'lower';
    }
  }
  return 'higher';
}

/**
 * High-performance file parser with lazy-loaded SheetJS
 * @param {File} file
 * @returns {Promise<Object>}
 */
export async function parseDecisionFile(file) {
  return new Promise(async (resolve, reject) => {
    try {
      const fileName = file.name || 'Uploaded Decision';
      const cleanTitle = fileName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      const isCSV = file.name.toLowerCase().endsWith('.csv');

      let rawRows = [];

      if (isCSV) {
        // Fast CSV parsing
        const text = await file.text();
        const parsed = Papa.parse(text, {
          skipEmptyLines: 'greedy',
          dynamicTyping: true,
        });
        rawRows = parsed.data;
      } else {
        // Lazy load SheetJS only for Excel files (.xlsx, .xls)
        const XLSX = await import('xlsx');
        const buffer = await file.arrayBuffer();
        const workbook = XLSX.read(buffer, {
          type: 'array',
          dense: true,
          cellFormula: false,
          cellHTML: false,
          cellText: false,
        });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        rawRows = XLSX.utils.sheet_to_json(worksheet, { header: 1, blankrows: false });
      }

      if (!rawRows || rawRows.length < 2) {
        throw new Error('The file is empty or does not contain enough rows (header + at least 2 data rows required).');
      }

      // Extract and sanitize headers
      const headers = (rawRows[0] || []).map((h) => (h !== undefined && h !== null ? String(h).trim() : ''));
      const criteriaNames = headers.slice(1).filter((h) => h !== '');

      if (criteriaNames.length === 0) {
        throw new Error('No criteria columns found. Please ensure column headers exist after the first column.');
      }

      // Limit criteria count to max 20 for optimal rendering performance
      const cappedCriteriaNames = criteriaNames.slice(0, 20);

      // Auto-compute balanced weights
      const equalWeight = Math.floor(100 / cappedCriteriaNames.length);
      let weightSum = 0;

      const criteria = cappedCriteriaNames.map((name, index) => {
        const critId = `crit_${index + 1}_${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
        const direction = inferCriterionDirection(name);
        let weight = equalWeight;
        if (index === cappedCriteriaNames.length - 1) {
          weight = Math.max(0, 100 - weightSum);
        } else {
          weightSum += weight;
        }

        return {
          id: critId,
          name: name,
          description: `Imported column "${name}"`,
          weight,
          direction,
        };
      });

      // Extract alternatives & numeric matrix values (capped to top 20 for UI smoothness)
      const dataRows = rawRows.slice(1).slice(0, 20);
      const alternatives = [];
      const matrixValues = {};

      dataRows.forEach((row, rIdx) => {
        if (!row || row.length === 0 || row[0] === null || row[0] === undefined || String(row[0]).trim() === '') {
          return;
        }

        const altId = `alt_${rIdx + 1}`;
        const altName = String(row[0]).trim();
        const altDesc = `Option ${rIdx + 1} from ${file.name}`;

        const rowValues = {};
        cappedCriteriaNames.forEach((cName, cIdx) => {
          const rawVal = row[cIdx + 1];
          let numVal = 0;
          if (typeof rawVal === 'number') {
            numVal = rawVal;
          } else if (rawVal !== null && rawVal !== undefined) {
            const sanitized = String(rawVal).replace(/[^0-9.-]/g, '');
            numVal = Number(sanitized);
          }
          const critObj = criteria[cIdx];
          if (critObj) {
            rowValues[critObj.id] = isNaN(numVal) ? 0 : numVal;
          }
        });

        alternatives.push({
          id: altId,
          name: altName,
          description: altDesc,
        });

        matrixValues[altId] = rowValues;
      });

      if (alternatives.length < 2) {
        throw new Error('Please include at least 2 alternatives in your dataset.');
      }

      // Auto-categorize
      let category = 'Education';
      const titleLower = cleanTitle.toLowerCase();
      if (titleLower.includes('laptop') || titleLower.includes('tech') || titleLower.includes('hardware') || titleLower.includes('cloud') || titleLower.includes('software')) {
        category = 'Technology';
      } else if (titleLower.includes('job') || titleLower.includes('career') || titleLower.includes('offer') || titleLower.includes('salary')) {
        category = 'Career';
      } else if (titleLower.includes('vendor') || titleLower.includes('business') || titleLower.includes('supplier')) {
        category = 'Business';
      } else if (titleLower.includes('product') || titleLower.includes('feature')) {
        category = 'Product';
      } else if (titleLower.includes('invest') || titleLower.includes('finance') || titleLower.includes('stock')) {
        category = 'Finance';
      }

      resolve({
        title: cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1),
        category,
        objective: `Compare and rank ${alternatives.length} options across ${criteria.length} quantitative criteria.`,
        description: `Imported from ${file.name} (${alternatives.length} alternatives, ${criteria.length} criteria).`,
        alternatives,
        criteria,
        matrixValues,
      });
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * Generate and download a sample CSV file
 */
export function downloadSampleCollegeCSV() {
  const headers = ['College', 'Placement_Score', 'Tuition_Fees_USD', 'Curriculum_Score', 'Location_Rating', 'AI_ML_Labs', 'Campus_Facilities'];
  const rows = [
    ['Stanford University', 98, 82000, 96, 95, 97, 95],
    ['UC Berkeley', 96, 52000, 97, 92, 96, 88],
    ['Carnegie Mellon University', 97, 80000, 99, 75, 99, 92],
    ['University of Washington', 93, 48000, 91, 88, 92, 90],
    ['MIT', 99, 84000, 98, 85, 98, 96],
  ];

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'sample_college_selection.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Generate and download sample Excel file (.xlsx) with dynamic import
 */
export async function downloadSampleLaptopExcel() {
  const XLSX = await import('xlsx');
  const data = [
    ['Laptop Model', 'CPU_Performance', 'Price_USD', 'Battery_Hours', 'Display_Quality', 'Portability_Weight_Kg'],
    ['MacBook Pro 16" (M3 Max)', 98, 3499, 18, 98, 2.1],
    ['Dell XPS 16 (RTX 4070)', 92, 2799, 9, 93, 2.2],
    ['ThinkPad P1 Gen 6', 90, 2499, 11, 89, 1.8],
    ['ASUS ROG Zephyrus G16', 95, 2299, 8, 94, 1.95],
    ['Framework Laptop 16', 86, 1999, 10, 88, 2.3],
  ];

  const ws = XLSX.utils.aoa_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Decisions');
  XLSX.writeFile(wb, 'sample_laptop_selection.xlsx');
}

export default {
  parseDecisionFile,
  inferCriterionDirection,
  downloadSampleCollegeCSV,
  downloadSampleLaptopExcel,
};
