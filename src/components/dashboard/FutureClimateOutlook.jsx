
import { useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { ExternalLink } from 'lucide-react'
import EcoIcon from '../icons/EcoIcon'

import {
  FUTURE_CLIMATE_PROJECTIONS,
  PROJECTION_SOURCE,
} from '../../data/futureClimateProjections'

function FutureClimateOutlook({ studentProfile, onExplain }) {
  const [period, setPeriod] = useState('mid')

  const periodDetails = {
    mid: {
      label: '2041â€“2060',
      title: 'Mid-century outlook',
      description: '20-year average global warming during 2041â€“2060.',
    },
    long: {
      label: '2081â€“2100',
      title: 'End-century outlook',
      description: '20-year average global warming during 2081â€“2100.',
    },
  }

  const chartData = FUTURE_CLIMATE_PROJECTIONS.map((item) => ({
    scenario: item.scenario,
    estimate: item[period].estimate,
    low: item[period].low,
    high: item[period].high,
    color: item.color,
  }))

  function explainProjection() {
    if (!onExplain) return

    const selectedPeriod = periodDetails[period]

    const scenarioData = chartData
      .map(
        (item) =>
          `${item.scenario}: central estimate ${item.estimate}Â°C, very likely range ${item.low}â€“${item.high}Â°C`
      )
      .join('\n')

    const context = `
DATASET: IPCC Sixth Assessment Report, Working Group I
SOURCE: Table SPM.1
REFERENCE BASELINE: 1850â€“1900
UNIT: Degrees Celsius
DATA TYPE: Assessed global surface temperature projections
TIME PERIOD: ${selectedPeriod.label}
PERIOD TYPE: 20-year average

STUDENT CLASS: ${studentProfile?.classLevel || '9'}

EMISSIONS SCENARIO DATA:
${scenarioData}

SCIENTIFIC INSTRUCTIONS:
Explain these projections at the student's class level.
Explain what SSP emissions scenarios represent.
Explain the difference between a central estimate and a very likely range.
These are global projections, not predictions for a specific city or student.
They are conditional scenarios, not probabilities or guaranteed outcomes.
Do not describe projections as actual observations.
Do not invent impacts or numerical data.
Clearly identify the 1850â€“1900 reference baseline.
`

    onExplain(context.trim())
  }

  const glassCard =
    'cosmos-glass cosmos-glass-hover rounded-2xl'

  return (
    <section className={`${glassCard} overflow-hidden p-5 md:p-7`}>
      <div className="flex items-start gap-3">
        <div className="cosmos-glass rounded-xl p-3 text-[#A9D9E8]">
          <EcoIcon name="overview" size={21} />
        </div>

        <div>
          <p className="text-[10px] tracking-[0.18em] text-[#A9D9E8]">
            IPCC Â· CLIMATE PROJECTIONS
          </p>

          <h2 className="mt-2 text-xl font-semibold text-white">
            Earth's Future Climate Outlook
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#A0AAB7]">
            Explore how different future greenhouse gas emissions
            pathways could influence global warming.
          </p>
        </div>
      </div>

      {/* Period selector */}
      <div className="mt-7 flex flex-wrap gap-2">
        {Object.entries(periodDetails).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => setPeriod(key)}
            className={`rounded-xl border px-4 py-2.5 text-sm transition ${
              period === key
                ? 'border-[#A9D9E8]/40 bg-[#A9D9E8]/[0.10] text-[#B9E4F0]'
                : 'border-white/[0.10] bg-white/[0.02] text-[#A0AAB7] hover:bg-white/[0.06]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="font-semibold text-white">
          {periodDetails[period].title}
        </h3>

        <p className="mt-1 text-xs text-[#A0AAB7]">
          {periodDetails[period].description}
        </p>
      </div>

      {/* Scenario chart */}
      <div className={`${glassCard} mt-5 p-3 md:p-5`}>
        <div className="h-72 w-full md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 12, left: -12, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#343A43"
                strokeDasharray="3 5"
                vertical={false}
              />

              <XAxis
                dataKey="scenario"
                stroke="#737B85"
                tick={{ fontSize: 10, fill: '#A0AAB7' }}
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                domain={[0, 6]}
                stroke="#737B85"
                tick={{ fontSize: 10, fill: '#A0AAB7' }}
                tickFormatter={(value) => `${value}Â°`}
                tickLine={false}
                axisLine={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: '#101820',
                  border: '1px solid rgba(207,225,245,0.16)',
                  borderRadius: '12px',
                  color: '#F4F5F6',
                  fontSize: '12px',
                }}
                formatter={(value) => [
                  `${Number(value).toFixed(1)}Â°C`,
                  'Central estimate',
                ]}
                labelFormatter={(label) => `Scenario: ${label}`}
              />

              <Bar dataKey="estimate" radius={[5, 5, 0, 0]}>
                {chartData.map((item) => (
                  <Cell key={item.scenario} fill={item.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <p className="mt-2 text-center text-[11px] text-[#929EAE]">
          Central estimate Â· Â°C above the 1850â€“1900 baseline
        </p>
      </div>

      {/* Scenario details */}
      <div className="mt-6 space-y-3">
        <h3 className="font-semibold text-white">
          Compare emissions scenarios
        </h3>

        {chartData.map((item) => (
          <div
            key={item.scenario}
            className="cosmos-glass cosmos-glass-hover rounded-xl p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <span className="text-sm font-medium text-white">
                  {item.scenario}
                </span>
              </div>

              <span className="text-sm font-semibold text-[#B9E4F0]">
                {item.estimate.toFixed(1)}Â°C
              </span>
            </div>

            <p className="mt-2 text-xs text-[#A0AAB7]">
              Very likely range: {item.low.toFixed(1)}Â°C â€“ {item.high.toFixed(1)}Â°C
            </p>
          </div>
        ))}
      </div>

      {/* Scientific explanation */}
      <div className={`${glassCard} mt-6 p-4`}>
        <p className="text-sm font-medium text-[#B9E4F0]">
          Understanding the scenarios
        </p>

        <p className="mt-2 text-xs leading-6 text-[#A0AAB7]">
          SSP scenarios describe alternative socioeconomic and
          greenhouse gas emissions pathways. They are conditional
          futures, not predictions of exactly what will happen.
          The ranges represent scientific uncertainty.
        </p>
      </div>

      {/* AI explanation */}
      <button
        type="button"
        onClick={explainProjection}
        disabled={!onExplain}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9E8]/20 bg-[#A9D9E8]/[0.07] px-4 py-3 text-sm font-medium text-[#A9D9E8] transition hover:bg-[#A9D9E8]/[0.13] disabled:opacity-40"
      >
        <EcoIcon name="ai" size={17} />
        Explain these future scenarios with AI
      </button>

      {/* Source */}
      <div className="mt-6 border-t border-white/[0.08] pt-5">
        <p className="text-xs font-medium text-[#A9D9E8]">
          SCIENTIFIC SOURCE
        </p>

        <p className="mt-2 text-xs leading-5 text-[#A0AAB7]">
          {PROJECTION_SOURCE.name} Â· {PROJECTION_SOURCE.table}.
          Temperature changes relative to {PROJECTION_SOURCE.baseline}.
          These are assessed projections, not observed temperatures.
        </p>

        <a
          href={PROJECTION_SOURCE.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-xs text-[#A9D9E8] hover:underline"
        >
          Read IPCC source <ExternalLink size={13} />
        </a>
      </div>
    </section>
  )
}

export default FutureClimateOutlook
