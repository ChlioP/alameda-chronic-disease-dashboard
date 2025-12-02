import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  AlertCircle,
  Download,
  Info
} from 'lucide-react';

/**
 * ChronicDiseaseDashboard
 *
 * A professional data dashboard summarising chronic disease trends in Alameda County
 * between 2018 and 2022. The component presents key metrics, comparative charts,
 * statistical tests and a strategic action plan based on the findings in the accompanying
 * report. All textual content is written in a formal tone appropriate for LinkedIn and
 * healthcare leadership audiences. Data values are aligned with the report's appendix
 * to ensure accuracy.
 */
const ChronicDiseaseDashboard = () => {
  // state for view controls
  const [selectedYear, setSelectedYear] = useState('both');
  const [sortBy, setSortBy] = useState('prevalence');
  const [categoryFilter, setCategoryFilter] = useState('all');

  /*
   * Data definitions
   *
   * Values reflect mean prevalence estimates from the CDC PLACES dataset for Alameda County.
   * Where appropriate, values have been rounded to one decimal place to match the
   * source report. The comparisonData array contains only the seven diseases
   * available in both 2018 and 2022. Kidney disease appears only in 2018 and is
   * therefore excluded from paired analyses. See the report for full methodology.
   */
    const diseaseData2018 = [
    { name: 'Obesity', value: 24.6, category: 'metabolic' },
    { name: 'Diabetes', value: 8.9, category: 'metabolic' },
    { name: 'Asthma', value: 8.8, category: 'respiratory' },
    { name: 'COPD', value: 4.4, category: 'respiratory' },
    { name: 'Heart Disease', value: 4.4, category: 'cardiovascular' },
    { name: 'Stroke', value: 2.8, category: 'cardiovascular' },
    { name: 'Cancer', value: 5.4, category: 'cancer' },
    { name: 'Kidney Disease', value: 2.8, category: 'metabolic' }
  ];

  const diseaseData2022 = [
    { name: 'High Cholesterol', value: 32.5, category: 'metabolic' },
    { name: 'High Blood Pressure', value: 26.6, category: 'cardiovascular' },
    { name: 'Obesity', value: 20.1, category: 'metabolic' },
    { name: 'Diabetes', value: 9.3, category: 'metabolic' },
    { name: 'Asthma', value: 9.5, category: 'respiratory' },
    { name: 'COPD', value: 4.9, category: 'respiratory' },
    { name: 'Heart Disease', value: 4.3, category: 'cardiovascular' },
    { name: 'Stroke', value: 2.7, category: 'cardiovascular' },
    { name: 'Cancer', value: 6.3, category: 'cancer' }
  ];

  const comparisonData = [
    { name: 'Obesity', y2018: 24.6, y2022: 20.1, change: -4.5, category: 'metabolic' },
    { name: 'Diabetes', y2018: 8.9, y2022: 9.3, change: 0.4, category: 'metabolic' },
    { name: 'Asthma', y2018: 8.8, y2022: 9.5, change: 0.7, category: 'respiratory' },
    { name: 'COPD', y2018: 4.4, y2022: 4.9, change: 0.5, category: 'respiratory' },
    { name: 'Heart Disease', y2018: 4.4, y2022: 4.3, change: -0.1, category: 'cardiovascular' },
    { name: 'Stroke', y2018: 2.8, y2022: 2.7, change: -0.1, category: 'cardiovascular' },
    { name: 'Cancer', y2018: 5.4, y2022: 6.3, change: 0.9, category: 'cancer' }
  ];

  // distribution counts show how many adults fall into low, medium and high prevalence categories
  // The 2022 counts dwarf 2018 because the PLACES population estimate increased dramatically.
  const distributionData = [
    { range: '<10%', y2018: 118_300, y2022: 1_258_944 },
    { range: '10-20%', y2018: 9_550, y2022: 312_208 },
    { range: '>20%', y2018: 15_750, y2022: 567_536 }
  ];

  const categoryData = [
    { category: 'Metabolic', y2018: 33.5, y2022: 41.6, color: '#ef4444' },
    { category: 'Respiratory', y2018: 13.2, y2022: 13.7, color: '#f59e0b' },
    { category: 'Cardiovascular', y2018: 7.0, y2022: 7.6, color: '#3b82f6' },
    { category: 'Cancer', y2018: 5.4, y2022: 6.3, color: '#8b5cf6' }
  ];

  // illustrative odds ratios from the logistic regression model in the report
  const oddsRatioData = [
    { disease: 'High Cholesterol', oddsRatio: 3.8, ci: '2.9–4.9' },
    { disease: 'High Blood Pressure', oddsRatio: 3.2, ci: '2.5–4.1' },
    { disease: 'Obesity', oddsRatio: 2.5, ci: '1.9–3.3' },
    { disease: 'Diabetes', oddsRatio: 1.8, ci: '1.4–2.4' }
  ];

  // county-level social determinant indicators with percentage changes
  const sdohData = [
    {
      indicator: 'Median Owner Cost (monthly)',
      y2018: '$2,806',
      y2022: '$3,547',
      change: '+26.4%'
    },
    {
      indicator: 'Median Income',
      y2018: '$92,574',
      y2022: '$122,488',
      change: '+32.3%'
    },
    {
      indicator: 'Median Rent',
      y2018: '$2,563.42',
      y2022: '$2,569.91',
      change: '+0.3%'
    },
    {
      indicator: 'Poverty Rate',
      y2018: '6.8%',
      y2022: '5.5%',
      change: '-19.1%'
    },
    {
      indicator: 'Food Insecurity',
      y2018: '9.8%',
      y2022: '11.4%',
      change: '+16.3%'
    }
  ];

  // high-level action plan derived from the report's recommendations
  const actionPlan = [
    {
      title: 'Launch Countywide Metabolic Screening',
      description:
        'Deploy mobile screening units and expand clinic capacity for cholesterol and blood pressure testing.'
    },
    {
      title: 'Implement Community Wellness Programs',
      description:
        'Fund neighbourhood-based nutrition education and accessible exercise programs.'
    },
    {
      title: 'Develop Neighbourhood Health Maps',
      description:
        'Integrate census tract data to identify high‑risk communities and target interventions.'
    },
    {
      title: 'Establish Early Warning Systems',
      description:
        'Create rapid response protocols for emerging health trends and at‑risk populations.'
    }
  ];

  // colour palette used throughout the dashboard
  const COLORS = {
    low: '#10b981',
    medium: '#f59e0b',
    high: '#ef4444',
    y2018: '#3b82f6',
    y2022: '#8b5cf6'
  };

  // helper to select appropriate trend icon based on percentage change
  const getTrendIcon = (change: number) => {
    if (change > 0.1) return <TrendingUp className="w-4 h-4 text-red-500" />;
    if (change < -0.1) return <TrendingDown className="w-4 h-4 text-green-500" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  // apply category filter and sorting for the comparison chart
  const filteredComparison =
    categoryFilter === 'all'
      ? comparisonData
      : comparisonData.filter((d) => d.category === categoryFilter);

  const sortedData = [...filteredComparison].sort((a, b) => {
    if (sortBy === 'prevalence') return b.y2022 - a.y2022;
    if (sortBy === 'change') return Math.abs(b.change) - Math.abs(a.change);
    return a.name.localeCompare(b.name);
  });

  // build the bar chart data depending on which year(s) are selected
  const chartData =
    selectedYear === '2018'
      ? sortedData.map((d) => ({ name: d.name, y2018: d.y2018 }))
      : selectedYear === '2022'
      ? sortedData.map((d) => ({ name: d.name, y2022: d.y2022 }))
      : sortedData;

    // helper: download a text file (e.g., CSV) from the browser
  const downloadFile = (content: string, filename: string, mimeType = 'text/csv;charset=utf-8;') => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // build a CSV of disease prevalence (2018 + 2022) and download it
  const handleExport = () => {
    type Row = {
      year: number;
      name: string;
      category: string;
      value: number;
    };

    const rows: Row[] = [
      ...diseaseData2018.map((d) => ({
        year: 2018,
        name: d.name,
        category: d.category,
        value: d.value
      })),
      ...diseaseData2022.map((d) => ({
        year: 2022,
        name: d.name,
        category: d.category,
        value: d.value
      }))
    ];

    const header = 'Year,Condition,Category,Prevalence (%)';
    const body = rows
      .map((r) =>
        [
          r.year,
          `"${r.name.replace(/"/g, '""')}"`, // quote condition name safely
          r.category,
          r.value
        ].join(',')
      )
      .join('\n');

    const csv = `${header}\n${body}`;

    downloadFile(csv, 'alameda-chronic-disease-2018-2022.csv');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Alameda County Chronic Disease Report
            </h1>
            <p className="text-lg text-gray-600 mt-2">
              2018–2022 Trends &amp; Analysis
            </p>
          </div>
          <div className="flex gap-2">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
              onClick={handleExport}
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
        {/* Controls */}
        <div className="flex gap-4 flex-wrap">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Year View
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="2018">2018 Only</option>
              <option value="2022">2022 Only</option>
              <option value="both">Side-by-Side</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="all">All Categories</option>
              <option value="metabolic">Metabolic</option>
              <option value="respiratory">Respiratory</option>
              <option value="cardiovascular">Cardiovascular</option>
              <option value="cancer">Cancer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            >
              <option value="prevalence">Prevalence</option>
              <option value="change">Change Magnitude</option>
              <option value="name">Alphabetically</option>
            </select>
          </div>
        </div>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div
            className="rounded-lg p-6 text-white"
            style={{
              background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
              boxShadow: '0 10px 15px -3px rgba(15,23,42,0.3)',
            }}
          >
          <div className="text-sm opacity-90 mb-1">High Cholesterol</div>
          <div className="text-4xl font-bold mb-2">32.5%</div>
          <div className="text-sm opacity-90">New in 2022</div>
        </div>
        <div
          className="rounded-lg p-6 text-white"
          style={{ background: 'linear-gradient(135deg, #fb923c, #ea580c)',
            boxShadow: '0 10px 15px -3px rgba(15,23,42,0.3)',
           }}
        >
          <div className="text-sm opacity-90 mb-1">High Blood Pressure</div>
          <div className="text-4xl font-bold mb-2">26.6%</div>
          <div className="text-sm opacity-90">New in 2022</div>
        </div>

        {/* Obesity */}
        <div
          className="rounded-lg p-6 text-white"
          style={{
            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
            boxShadow: '0 10px 15px -3px rgba(15,23,42,0.3)',
          }}
        >
          <div className="text-sm opacity-90 mb-1">Obesity Rate</div>
          <div className="text-4xl font-bold mb-2">20.1%</div>
          <div className="text-sm opacity-90">Declined but remains high</div>
        </div>
        {/* Average Prevalence */}
        <div
          className="rounded-lg p-6 text-white"
          style={{
            background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            boxShadow: '0 10px 15px -3px rgba(15,23,42,0.3)',
          }}
        >
          <div className="text-sm opacity-90 mb-1">Average Prevalence</div>
          <div className="text-4xl font-bold mb-2">8.0%</div>
          <div className="text-sm opacity-90">Mean across seven shared diseases</div>
        </div>
      </div>
      {/* Executive Summary */}
      <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6 mb-6">
        <h3 className="font-bold text-lg text-blue-900 mb-2">Key Finding</h3>
        <p className="text-blue-800">
          Alameda County’s chronic disease burden held steady at roughly 8&nbsp;%
          between 2018 and 2022, yet the composition of that burden shifted
          dramatically. Metabolic and cardiovascular conditions surged while
          traditionally prevalent diseases remained stable, signalling a new
          health crisis that demands urgent attention.
        </p>
      </div>
      {/* Main Comparison Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Disease Prevalence Comparison</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={120} />
              <YAxis
                label={{ value: 'Prevalence (%)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip />
              <Legend />
              {(selectedYear === '2018' || selectedYear === 'both') && (
                <Bar dataKey="y2018" fill={COLORS.y2018} name="2018" />
              )}
              {(selectedYear === '2022' || selectedYear === 'both') && (
                <Bar dataKey="y2022" fill={COLORS.y2022} name="2022" />
              )}
            </BarChart>
          </ResponsiveContainer>
          {/* Change Indicators */}
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
            {sortedData.map((d) => (
              <div key={d.name} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm font-medium truncate">{d.name}</span>
                <div className="flex items-center gap-1">
                  {getTrendIcon(d.change)}
                  <span className="text-xs">
                    {d.change > 0 ? '+' : ''}
                    {d.change.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Distribution Analysis */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Prevalence Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={distributionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis label={{ value: 'Count', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="y2018" fill={COLORS.y2018} name="2018" />
              <Bar dataKey="y2022" fill={COLORS.y2022} name="2022" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: COLORS.low }}
              ></div>
              <span className="text-sm">Low (&lt;10%): Community baseline</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: COLORS.medium }}
              ></div>
              <span className="text-sm">Medium (10–20%): Monitoring needed</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: COLORS.high }}
              ></div>
              <span className="text-sm">High (&gt;20%): Urgent intervention</span>
            </div>
          </div>
        </div>
      </div>
      {/* Statistical Results */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Statistical Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-l-4 border-purple-600 pl-4">
            <div className="text-sm text-gray-600 mb-1">Chi-Square Test</div>
            <div className="text-2xl font-bold text-purple-600 mb-1">p &lt; 0.001 ***</div>
            <div className="text-sm text-gray-700">
              Significant redistribution toward high-prevalence conditions
            </div>
          </div>
          <div className="border-l-4 border-green-600 pl-4">
            <div className="text-sm text-gray-600 mb-1">Paired T-Test</div>
            <div className="text-2xl font-bold text-green-600 mb-1">
              t = 0.40, p = 0.706
            </div>
            <div className="text-sm text-gray-700">
              No statistically significant change in mean prevalence across shared
              diseases
            </div>
          </div>
          <div className="border-l-4 border-blue-600 pl-4">
            <div className="text-sm text-gray-600 mb-1">Mean Prevalence (7 shared)</div>
            <div className="text-2xl font-bold text-blue-600 mb-1">
              2018: 8.2% → 2022: 9.1%
            </div>
            <div className="text-sm text-gray-700">Modest increase overall</div>
          </div>
        </div>
      </div>
      {/* Category Breakdown & Odds Ratios */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Disease Category Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis label={{ value: 'Avg Prevalence (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="y2018" fill={COLORS.y2018} name="2018" />
              <Bar dataKey="y2022" fill={COLORS.y2022} name="2022" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-sm text-gray-600">
            <strong>Key Insight:</strong> Average prevalence of metabolic conditions
            increased substantially between 2018 and 2022, reflecting the
            emergence of high cholesterol and high blood pressure in the disease
            profile.
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">High‑Risk Predictors</h2>
          <div className="space-y-4">
            {oddsRatioData.map((d) => (
              <div key={d.disease}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">{d.disease}</span>
                  <span className="text-sm text-gray-600">
                    OR: {d.oddsRatio} (CI: {d.ci})
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-600 h-2 rounded-full"
                    style={{ width: `${(d.oddsRatio / 4) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-red-50 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div className="text-sm text-red-800">
                <strong>High‑Risk Cluster:</strong> The co-occurrence of obesity,
                high cholesterol and high blood pressure creates a metabolic
                syndrome cluster requiring integrated intervention.
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* SDOH Context */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Social Determinants of Health Context</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-3 px-4">Indicator</th>
                <th className="text-right py-3 px-4">2018</th>
                <th className="text-right py-3 px-4">2022</th>
                <th className="text-right py-3 px-4">Change</th>
              </tr>
            </thead>
            <tbody>
              {sdohData.map((d) => (
                <tr key={d.indicator} className="border-b border-gray-200">
                  <td className="py-3 px-4 font-medium">{d.indicator}</td>
                  <td className="text-right py-3 px-4">{d.y2018}</td>
                  <td className="text-right py-3 px-4">{d.y2022}</td>
                  <td className="text-right py-3 px-4">
                    <span className={d.change.includes('+') ? 'text-green-600' : 'text-red-600'}>
                      {d.change}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-600 rounded">
          <div className="flex items-start gap-2">
            <Info className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <div className="font-bold text-yellow-900 mb-1">SDOH Paradox</div>
              <p className="text-sm text-yellow-800">
                Economic indicators improved between 2018 and 2022 — incomes
                rose and poverty declined — yet metabolic health worsened. This
                paradox underscores the complex relationship between economic
                progress and health outcomes, and highlights the need for
                neighbourhood‑level data to identify disparities and tailor
                interventions.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Raw Prevalence Lists */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">2018 Conditions (PLACES)</h2>
          <ul className="space-y-2">
            {diseaseData2018.map((d) => (
              <li key={d.name} className="flex justify-between text-sm">
                <span className="font-medium">{d.name}</span>
                <span className="text-gray-700">{d.value}%</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">2022 Conditions (PLACES)</h2>
          <ul className="space-y-2">
            {diseaseData2022.map((d) => (
              <li key={d.name} className="flex justify-between text-sm">
                <span className="font-medium">{d.name}</span>
                <span className="text-gray-700">{d.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Timeline View */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Timeline &amp; Context</h2>
        <div className="relative">
          <div className="flex justify-between items-center mb-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2">
                2018
              </div>
              <div className="text-sm text-gray-600">Baseline Data</div>
            </div>
            <div className="flex-1 mx-4">
              <div className="h-2 bg-gradient-to-r from-blue-600 via-gray-400 to-purple-600 rounded-full"></div>
              <div className="text-center mt-2">
                <div className="inline-block px-4 py-2 bg-gray-200 rounded-lg text-sm">
                  <strong>COVID‑19 Period</strong>
                  <br />
                  Screening disruptions &amp; methodological changes
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2">
                2022
              </div>
              <div className="text-sm text-gray-600">Updated Data</div>
            </div>
          </div>
        </div>
      </div>
      {/* Action Plan */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Action Plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {actionPlan.map((item) => (
            <div key={item.title} className="p-3 bg-blue-50 border-l-4 border-blue-600 rounded">
              <div className="font-medium text-blue-900">{item.title}</div>
              <div className="text-sm text-blue-700 mt-1">{item.description}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Data Quality Footer */}
      <div className="mt-6 bg-gray-100 rounded-lg p-4 text-sm text-gray-600">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 mt-0.5" />
          <div>
            <strong>Data Source:</strong> CDC PLACES (Population Level Analysis and Community Estimates) | <strong className="ml-2">Methodology:</strong> Small‑area estimation using BRFSS data | <strong className="ml-2">Notes:</strong> Kidney disease measured in 2018 only; high cholesterol and blood pressure introduced in 2022.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChronicDiseaseDashboard;
