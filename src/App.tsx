import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Calculation = {
  fuelNeeded: number
  totalCost: number
  splitPerPerson: number
  payers: number
}

type Errors = {
  distance?: string
  mileage?: string
  fuelPrice?: string
  people?: string
  general?: string
}

const roundToNearest = (value: number, factor: number): number => {
  return Math.round(value / factor) * factor
}

function App() {
  const [distance, setDistance] = useState('120')
  const [mileage, setMileage] = useState('11')
  const [fuelPrice, setFuelPrice] = useState('105')
  const [people, setPeople] = useState('3')
  const [includeOwner, setIncludeOwner] = useState(true)
  const [roundTo, setRoundTo] = useState('1')

  const [errors, setErrors] = useState<Errors>({})
  const [result, setResult] = useState<Calculation | null>(null)
  const [copied, setCopied] = useState(false)

  const summary = useMemo(() => {
    if (!result) return ''

    const inclusionText = includeOwner ? 'including owner' : 'excluding owner'

    return [
      'TRIP COST SPLIT',
      '',
      `Total Cost: Rs ${result.totalCost.toFixed(2)}`,
      `Distance: ${distance} km`,
      `Mileage: ${mileage} km/l`,
      `Fuel Price: Rs ${fuelPrice}/l`,
      `People: ${people}`,
      '',
      'SPLIT:',
      `Each person pays: Rs ${result.splitPerPerson.toFixed(0)}`,
      `(${result.payers} people paying ${inclusionText})`,
    ].join('\n')
  }, [result, includeOwner, distance, mileage, fuelPrice, people])

  const validate = (): { parsed: Record<string, number> | null; nextErrors: Errors } => {
    const nextErrors: Errors = {}

    const parsedDistance = Number(distance)
    const parsedMileage = Number(mileage)
    const parsedFuelPrice = Number(fuelPrice)
    const parsedPeople = Number(people)

    if (!Number.isFinite(parsedDistance) || parsedDistance <= 0) {
      nextErrors.distance = 'Distance must be a positive number.'
    }

    if (!Number.isFinite(parsedMileage) || parsedMileage <= 0) {
      nextErrors.mileage = 'Mileage must be a positive number.'
    }

    if (!Number.isFinite(parsedFuelPrice) || parsedFuelPrice <= 0) {
      nextErrors.fuelPrice = 'Fuel price must be a positive number.'
    }

    if (!Number.isFinite(parsedPeople) || parsedPeople <= 0 || !Number.isInteger(parsedPeople)) {
      nextErrors.people = 'People must be a positive whole number.'
    }

    const payers = includeOwner ? parsedPeople : parsedPeople - 1
    if (Number.isFinite(parsedPeople) && payers <= 0) {
      nextErrors.general = 'At least 1 person must be paying. Increase people or include owner.'
    }

    if (Object.keys(nextErrors).length > 0) {
      return { parsed: null, nextErrors }
    }

    return {
      parsed: {
        distance: parsedDistance,
        mileage: parsedMileage,
        fuelPrice: parsedFuelPrice,
        people: parsedPeople,
      },
      nextErrors,
    }
  }

  const handleCalculate = (event: FormEvent) => {
    event.preventDefault()
    setCopied(false)

    const { parsed, nextErrors } = validate()
    setErrors(nextErrors)

    if (!parsed) {
      setResult(null)
      return
    }

    const fuelNeeded = parsed.distance / parsed.mileage
    const totalCost = fuelNeeded * parsed.fuelPrice
    const payers = includeOwner ? parsed.people : parsed.people - 1
    const rawSplit = totalCost / payers
    const splitPerPerson = roundToNearest(rawSplit, Number(roundTo))

    setResult({
      fuelNeeded,
      totalCost,
      splitPerPerson,
      payers,
    })
  }

  const handleReset = () => {
    setDistance('120')
    setMileage('11')
    setFuelPrice('105')
    setPeople('3')
    setIncludeOwner(true)
    setRoundTo('1')
    setErrors({})
    setResult(null)
    setCopied(false)
  }

  const handleCopy = async () => {
    if (!summary) return

    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="app-shell">
      <div className="brand">SPLITTER</div>

      <section className="layout">
        <aside className="steps-panel">
          <h1>TRIP FUEL SPLIT CALCULATOR</h1>
          <p className="subtitle">SPLIT FUEL FAIRLY</p>

          <div className="divider" />

          <p className="eyebrow">HOW IT WORKS</p>

          <ol className="steps-list">
            <li>
              <span className="badge">01</span>
              <div>
                <h2>ENTER TRIP DETAILS</h2>
                <p>DISTANCE, MILEAGE, PRICE &amp; PEOPLE</p>
              </div>
            </li>
            <li>
              <span className="badge">02</span>
              <div>
                <h2>SET RULES</h2>
                <p>INCLUDE VEHICLE OWNER OR SPLIT EQUALLY</p>
              </div>
            </li>
            <li>
              <span className="badge">03</span>
              <div>
                <h2>SHARE COST</h2>
                <p>COPY THE SUMMARY TO YOUR GROUP CHAT</p>
              </div>
            </li>
          </ol>
        </aside>

        <section className="calculator-card">
          <form onSubmit={handleCalculate}>
            <div className="card-header">
              <p>TRIP DETAILS</p>
            </div>

            <div className="grid-two">
              <label>
                DISTANCE (KM)
                <input type="number" min="0" step="any" value={distance} onChange={(e) => setDistance(e.target.value)} />
                {errors.distance ? <small className="error">{errors.distance}</small> : null}
              </label>
              <label>
                MILEAGE (KM/L)
                <input type="number" min="0" step="any" value={mileage} onChange={(e) => setMileage(e.target.value)} />
                {errors.mileage ? <small className="error">{errors.mileage}</small> : null}
              </label>
            </div>

            <div className="grid-two">
              <label>
                FUEL PRICE (RS/L)
                <input type="number" min="0" step="any" value={fuelPrice} onChange={(e) => setFuelPrice(e.target.value)} />
                {errors.fuelPrice ? <small className="error">{errors.fuelPrice}</small> : null}
              </label>
              <label>
                PEOPLE IN VEHICLE
                <input type="number" min="1" step="1" value={people} onChange={(e) => setPeople(e.target.value)} />
                {errors.people ? <small className="error">{errors.people}</small> : null}
              </label>
            </div>

            <div className="card-header config-header">
              <p>CONFIGURATION</p>
            </div>

            <div className="config-row">
              <label className="inline-check">
                <input type="checkbox" checked={includeOwner} onChange={(e) => setIncludeOwner(e.target.checked)} />
                INCLUDE OWNER
              </label>

              <label className="rounding-select">
                <span className="sr-only">Rounding preference</span>
                <select value={roundTo} onChange={(e) => setRoundTo(e.target.value)}>
                  <option value="1">Round to Rs 1</option>
                  <option value="5">Round to Rs 5</option>
                  <option value="10">Round to Rs 10</option>
                </select>
              </label>
            </div>

            {errors.general ? <p className="error block">{errors.general}</p> : null}

            <button type="submit" className="primary-btn">
              CALCULATE SPLIT
            </button>
            <button type="button" className="ghost-btn" onClick={handleReset}>
              RESET
            </button>
          </form>

          {result ? (
            <section className="results">
              <div className="totals">
                <div>
                  <p>TOTAL FUEL COST</p>
                  <h3>Rs {result.totalCost.toFixed(2)}</h3>
                </div>
                <div className="split-pill">
                  <p>EACH PERSON PAYS</p>
                  <h3>Rs {result.splitPerPerson.toFixed(0)}</h3>
                </div>
              </div>

              <div className="details-box">
                <p>Distance: {distance} km</p>
                <p>Mileage: {mileage} km/l</p>
                <p>Fuel: Rs {fuelPrice}/l</p>
                <p>People: {people}</p>
                <p>Fuel needed: {result.fuelNeeded.toFixed(2)} l</p>
                <p>
                  {result.payers} people splitting ({includeOwner ? 'owner included' : 'owner excluded'})
                </p>
              </div>

              <button type="button" className="copy-btn" onClick={handleCopy}>
                COPY SUMMARY
              </button>
              {copied ? <p className="copy-success">Summary copied.</p> : null}

              <textarea className="summary-output" value={summary} readOnly aria-label="Share summary" />
            </section>
          ) : null}
        </section>
      </section>
    </main>
  )
}

export default App

