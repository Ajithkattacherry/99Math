import { Fragment, type CSSProperties } from "react";
import type { Challenge, PlaceName } from "../lib/webWarehouse";
import type { StrategyId } from "../lib/strategies";

interface VisualModelProps {
  challenge: Challenge;
  strategy: StrategyId | null;
}

function Dots({ count }: { count: number }) {
  return (
    <div className="dots" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className="item-dot" />
      ))}
    </div>
  );
}

function additionSentence(times: number, value: number): string {
  if (times <= 0) {
    return "0";
  }
  return Array.from({ length: times }, () => value).join(" + ");
}

function SkipStrip({ step, count }: { step: number; count: number }) {
  if (step <= 0 || count <= 0) {
    return null;
  }
  const values = Array.from({ length: count + 1 }, (_, index) => index * step);
  return (
    <div className="skip-strip" aria-label={`Skip-count by ${step}`}>
      {values.map((value, index) => (
        <span
          key={index}
          className={`skip-value ${index === values.length - 1 ? "final" : ""}`}
        >
          {value}
        </span>
      ))}
    </div>
  );
}

function FractionBar({
  parts,
  shaded,
  unit,
  label,
}: {
  parts: number;
  shaded: number;
  unit: string;
  label?: string;
}) {
  return (
    <div className="fraction-bar-wrap">
      <div
        className="fraction-bar"
        role="img"
        aria-label={`${shaded} of ${parts} equal parts of a ${unit} shaded`}
      >
        {Array.from({ length: parts }, (_, index) => (
          <span
            key={index}
            className={`fraction-part ${index < shaded ? "shaded" : ""}`}
          />
        ))}
      </div>
      {label ? <span className="fraction-caption">{label}</span> : null}
    </div>
  );
}

function FractionCircle({
  parts,
  shaded,
  unit,
}: {
  parts: number;
  shaded: number;
  unit: string;
}) {
  const segment = 360 / parts;
  return (
    <div className="fraction-circle-wrap">
      <div
        className="fraction-circle"
        role="img"
        aria-label={`${shaded} of ${parts} equal parts of a ${unit} shaded`}
        style={
          {
            "--shade-angle": `${shaded * segment}deg`,
          } as CSSProperties
        }
      >
        {Array.from({ length: parts }, (_, index) => (
          <span
            key={index}
            className="fraction-spoke"
            style={{ transform: `rotate(${index * segment}deg)` }}
          />
        ))}
      </div>
    </div>
  );
}

function FractionNumberLine({
  denominator,
  mark,
}: {
  denominator: number;
  mark: number;
}) {
  return (
    <div
      className="number-line-wrap"
      role="img"
      aria-label={`Number line from 0 to 1 split into ${denominator} equal spaces, with a star at ${mark}/${denominator}`}
    >
      <div className="number-line">
        <span
          className="number-line-star"
          style={{ left: `${(mark / denominator) * 100}%` }}
        >
          ⭐
        </span>
        {Array.from({ length: denominator + 1 }, (_, index) => (
          <span
            key={index}
            className="number-line-tick"
            style={{ left: `${(index / denominator) * 100}%` }}
          >
            {index === 0 || index === denominator ? (
              <small className="number-line-edge">
                {index === 0 ? 0 : 1}
              </small>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}


function formatValue(value: number): string {
  return value.toLocaleString("en-US");
}

function countLabel(count: number, singular: string): string {
  return `${count} ${count === 1 ? singular : `${singular}s`}`;
}

function PlaceValueChart({
  value,
  highlight,
}: {
  value: number;
  highlight?: PlaceName;
}) {
  const places: { id: PlaceName; label: string; worth: number }[] = [
    { id: "thousands", label: "Thousands", worth: 1000 },
    { id: "hundreds", label: "Hundreds", worth: 100 },
    { id: "tens", label: "Tens", worth: 10 },
    { id: "ones", label: "Ones", worth: 1 },
  ].filter((place) => value >= 1000 || place.id !== "thousands") as {
    id: PlaceName;
    label: string;
    worth: number;
  }[];

  const digits: Record<PlaceName, number> = {
    thousands: Math.floor(value / 1000) % 10,
    hundreds: Math.floor(value / 100) % 10,
    tens: Math.floor(value / 10) % 10,
    ones: value % 10,
  };

  return (
    <div
      className="place-value-chart"
      role="img"
      aria-label={`Place value chart for ${formatValue(value)}`}
    >
      {places.map((place) => (
        <div
          key={place.id}
          className={`place-column ${highlight === place.id ? "highlight" : ""}`}
        >
          <span className="place-digit">{digits[place.id]}</span>
          <span className="place-name">{place.label}</span>
          <span className="place-worth">{formatValue(place.worth)}</span>
        </div>
      ))}
    </div>
  );
}

function BaseTenBlocks({
  thousands,
  hundreds,
  tens,
  ones,
  unit,
}: {
  thousands: number;
  hundreds: number;
  tens: number;
  ones: number;
  unit: string;
}) {
  const groups = [
    { id: "thousands", label: "thousand", count: thousands, value: "1,000" },
    { id: "hundreds", label: "hundred", count: hundreds, value: "100" },
    { id: "tens", label: "ten", count: tens, value: "10" },
    { id: "ones", label: "one", count: ones, value: "1" },
  ].filter((group) => group.count > 0);

  return (
    <div
      className="base-ten"
      role="img"
      aria-label={`${countLabel(thousands, "thousand")}, ${countLabel(
        hundreds,
        "hundred",
      )}, ${countLabel(tens, "ten")}, and ${countLabel(ones, "one")} of ${unit}`}
    >
      {groups.map((group) => (
        <div className="base-ten-group" key={group.id}>
          <span className="base-ten-count">
            {countLabel(group.count, group.label)}
          </span>
          <div className="base-ten-blocks">
            {Array.from({ length: group.count }, (_, index) => (
              <span key={index} className={`base-ten-block ${group.id}`}>
                {group.value}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ExpandedForm({
  parts,
  missingIndex,
}: {
  parts: number[];
  missingIndex?: number;
}) {
  return (
    <div
      className="expanded-form"
      role="img"
      aria-label="Number broken into place-value parts"
    >
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? <span className="expanded-operator">+</span> : null}
          <span
            className={`expanded-part ${
              missingIndex === index ? "missing" : ""
            }`}
          >
            {missingIndex === index ? "?" : formatValue(part)}
          </span>
        </Fragment>
      ))}
    </div>
  );
}

function SplitCalculation({
  a,
  b,
  operation,
  nextStep,
  unit,
}: {
  a: number;
  b: number;
  operation: "+" | "−";
  nextStep?: { operation: "+" | "−"; value: number };
  unit: string;
}) {
  return (
    <div
      className="split-calculation"
      role="img"
      aria-label={`${formatValue(a)} ${operation} ${formatValue(b)}${
        nextStep ? ` ${nextStep.operation} ${formatValue(nextStep.value)}` : ""
      }`}
    >
      <div className="calc-row">
        <span className="calc-number">{formatValue(a)}</span>
      </div>
      <div className="calc-row">
        <span className="calc-operator">{operation}</span>
        <span className="calc-number">{formatValue(b)}</span>
      </div>
      {nextStep ? (
        <div className="calc-row">
          <span className="calc-operator">{nextStep.operation}</span>
          <span className="calc-number">{formatValue(nextStep.value)}</span>
        </div>
      ) : null}
      <span className="calc-line" />
      <div className="calc-row">
        <span className="calc-number calc-unknown">?</span>
      </div>
      <span className="calc-unit">{unit}</span>
    </div>
  );
}

function RoundingLine({
  value,
  lower,
  upper,
  step,
}: {
  value: number;
  lower: number;
  upper: number;
  step: number;
}) {
  const position = Math.min(100, Math.max(0, ((value - lower) / step) * 100));
  return (
    <div
      className="rounding-line-wrap"
      role="img"
      aria-label={`Number line showing ${formatValue(
        value,
      )} between ${formatValue(lower)} and ${formatValue(upper)}`}
    >
      <div className="rounding-line">
        <span className="rounding-end lower">{formatValue(lower)}</span>
        <span className="rounding-end upper">{formatValue(upper)}</span>
        <span className="rounding-marker" style={{ left: `${position}%` }}>
          {formatValue(value)}
        </span>
      </div>
    </div>
  );
}

function EstimateTable({
  rows,
  operations,
}: {
  rows: { original: number; rounded: number }[];
  operations: ("+" | "−")[];
}) {
  return (
    <div
      className="estimate-table"
      role="img"
      aria-label="Numbers rounded to friendly benchmarks"
    >
      <div className="estimate-head">
        <span />
        <span>Number</span>
        <span />
        <span>Friendly</span>
      </div>
      {rows.map((row, index) => (
        <div className="estimate-row" key={index}>
          <span className="estimate-op">
            {index === 0 ? "" : operations[index - 1]}
          </span>
          <span className="estimate-actual">{formatValue(row.original)}</span>
          <span className="estimate-arrow">→</span>
          <span className="estimate-rounded">{formatValue(row.rounded)}</span>
        </div>
      ))}
    </div>
  );
}

function clockTimeLabel(hours: number, minutes: number): string {
  return `${hours}:${String(minutes).padStart(2, "0")}`;
}

function AnalogClock({
  hours,
  minutes,
  label,
}: {
  hours: number;
  minutes: number;
  label?: string;
}) {
  const minuteAngle = minutes * 6;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  return (
    <div className="clock-wrap">
      <div
        className="clock-face"
        role="img"
        aria-label={`Clock showing ${clockTimeLabel(hours, minutes)}`}
      >
        {Array.from({ length: 12 }, (_, index) => {
          const number = index === 0 ? 12 : index;
          const angle = (index * 30 - 90) * (Math.PI / 180);
          return (
            <span
              key={number}
              className="clock-number"
              style={{
                left: `${50 + 40 * Math.cos(angle)}%`,
                top: `${50 + 40 * Math.sin(angle)}%`,
              }}
            >
              {number}
            </span>
          );
        })}
        {Array.from({ length: 60 }, (_, index) => (
          <span
            key={`tick-${index}`}
            className={`clock-tick ${index % 5 === 0 ? "major" : ""}`}
            style={{ transform: `rotate(${index * 6}deg)` }}
          />
        ))}
        <span
          className="clock-hand hour"
          style={{ transform: `rotate(${hourAngle}deg)` }}
        />
        <span
          className="clock-hand minute"
          style={{ transform: `rotate(${minuteAngle}deg)` }}
        />
        <span className="clock-center" />
      </div>
      {label ? <span className="clock-label">{label}</span> : null}
    </div>
  );
}

function RulerModel({
  scaleMax,
  lines,
}: {
  scaleMax: number;
  lines: { label: string; start: number; end: number }[];
}) {
  return (
    <div className="ruler-wrap">
      {lines.map((line) => (
        <div className="ruler-row" key={line.label}>
          <span className="ruler-label">{line.label}</span>
          <div
            className="ruler"
            role="img"
            aria-label={`${line.label} starts at ${line.start} inches and ends at ${line.end} inches`}
          >
            <span
              className="ruler-bar"
              aria-hidden="true"
              style={{
                left: `${(line.start / scaleMax) * 100}%`,
                width: `${((line.end - line.start) / scaleMax) * 100}%`,
              }}
            />
            {Array.from({ length: scaleMax + 1 }, (_, index) => (
              <span
                key={index}
                className={`ruler-tick ${index === 0 ? "edge-start" : ""} ${
                  index === scaleMax ? "edge-end" : ""
                }`}
                style={{ left: `${(index / scaleMax) * 100}%` }}
              >
                {index}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MeasureModel({
  kind,
  primary,
  secondary,
  note,
}: {
  kind: "capacity" | "mass" | "length";
  primary: { amount: number; unit: string; label: string; repeat?: number };
  secondary?: { amount: number; unit: string; label: string };
  note?: string;
}) {
  const icon = kind === "capacity" ? "🛢️" : kind === "mass" ? "⚖️" : "📏";
  const repeat = Math.max(1, Math.min(primary.repeat ?? 1, 5));

  return (
    <div className="measure-wrap">
      <div className="measure-grid">
        {Array.from({ length: repeat }, (_, index) => (
          <div className="measure-card" key={`primary-${index}`}>
            <span className="measure-icon" aria-hidden="true">
              {icon}
            </span>
            <span className="measure-amount">
              {primary.amount} {primary.unit}
            </span>
            <span className="measure-label">
              {repeat > 1 ? `${primary.label} ${index + 1}` : primary.label}
            </span>
          </div>
        ))}
        {secondary ? (
          <div className="measure-card secondary">
            <span className="measure-icon" aria-hidden="true">
              {kind === "mass" ? "📦" : icon}
            </span>
            <span className="measure-amount">
              {secondary.amount} {secondary.unit}
            </span>
            <span className="measure-label">{secondary.label}</span>
          </div>
        ) : null}
      </div>
      {note ? <p className="model-note">{note}</p> : null}
    </div>
  );
}



export default function VisualModel({ challenge, strategy }: VisualModelProps) {
  const visual = challenge.visual;

  if (visual.type === "groups") {
    const spotlight = strategy === "equal-groups" || strategy === "fair-share";
    return (
      <div
        className="model model-groups"
        role="img"
        aria-label={`${visual.groups} equal groups of ${visual.groupSize} ${visual.unit}`}
      >
        {visual.groups === 0 ? (
          <p className="model-note">0 groups — there is nothing to count.</p>
        ) : (
          <div className="groups-grid">
            {Array.from({ length: visual.groups }, (_, groupIndex) => (
              <div
                key={groupIndex}
                className={`group-box ${spotlight && groupIndex === 0 ? "spotlight" : ""}`}
              >
                <span className="group-label">
                  {visual.groupLabel} {groupIndex + 1}
                </span>
                <Dots count={visual.groupSize} />
              </div>
            ))}
          </div>
        )}
        {strategy === "skip-count" ? (
          <SkipStrip step={visual.groupSize} count={visual.groups} />
        ) : null}
        {strategy === "repeated-addition" ? (
          <p className="model-note">
            {additionSentence(visual.groups, visual.groupSize)} = {visual.total}
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "array") {
    return (
      <div
        className="model model-array"
        role="img"
        aria-label={`Array with ${visual.rows} rows and ${visual.columns} columns of ${visual.unit}`}
      >
        <div className="array-rows">
          {Array.from({ length: visual.rows }, (_, rowIndex) => (
            <div
              key={rowIndex}
              className={`array-row ${
                strategy === "array-rows" && rowIndex === 0 ? "spotlight-row" : ""
              } ${visual.splitAfter === rowIndex ? "split-row" : ""}`}
            >
              {Array.from({ length: visual.columns }, (_, columnIndex) => (
                <span key={columnIndex} className="array-tile" aria-hidden="true" />
              ))}
            </div>
          ))}
        </div>
        {strategy === "skip-count" ? (
          <SkipStrip step={visual.columns} count={visual.rows} />
        ) : null}
        {strategy === "commutative" ? (
          <p className="model-note">
            {visual.rows} × {visual.columns} = {visual.columns} × {visual.rows}
          </p>
        ) : null}
        {strategy === "decompose" && visual.splitAfter ? (
          <p className="model-note">
            Top part: {visual.splitAfter} rows · Bottom part:{" "}
            {visual.rows - visual.splitAfter} rows
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "tens") {
    return (
      <div
        className="model model-tens"
        role="img"
        aria-label={`${visual.groups} groups of ${visual.tensPerGroup} rods of ten ${visual.unit}`}
      >
        <div className="tens-grid">
          {Array.from({ length: visual.groups }, (_, groupIndex) => (
            <div
              key={groupIndex}
              className={`ten-group ${
                strategy === "place-value" && groupIndex === 0 ? "spotlight" : ""
              }`}
            >
              <span className="group-label">Group {groupIndex + 1}</span>
              <div className="rods">
                {Array.from({ length: visual.tensPerGroup }, (_, rodIndex) => (
                  <span key={rodIndex} className="rod">
                    10
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        {strategy === "skip-count" ? (
          <SkipStrip step={visual.tensPerGroup * 10} count={visual.groups} />
        ) : null}
        {strategy === "place-value" ? (
          <p className="model-note">
            Each rod is 10. {visual.groups} × {visual.tensPerGroup} tens ={" "}
            {visual.groups * visual.tensPerGroup} tens.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "share") {
    return (
      <div
        className="model model-share"
        role="img"
        aria-label={`${visual.groups} groups and ${visual.total} ${visual.unit} to share`}
      >
        <div className="groups-grid">
          {Array.from({ length: visual.groups }, (_, groupIndex) => (
            <div
              key={groupIndex}
              className={`group-box empty ${
                strategy === "fair-share" && groupIndex === 0 ? "spotlight" : ""
              }`}
            >
              <span className="group-label">
                {visual.groupLabel} {groupIndex + 1}
              </span>
              <span className="group-question">?</span>
            </div>
          ))}
        </div>
        <div className="pile-wrap">
          <span className="pile-label">
            {visual.total} {visual.unit}
          </span>
          <Dots count={visual.total} />
        </div>
        {strategy === "inverse" ? (
          <p className="model-note">
            Think: {visual.groups} × ? = {visual.total}.
          </p>
        ) : null}
        {strategy === "fair-share" ? (
          <p className="model-note">Deal one item to each group, then repeat.</p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "grouping") {
    return (
      <div
        className="model model-grouping"
        role="img"
        aria-label={`${visual.total} ${visual.unit} and groups of ${visual.groupSize}`}
      >
        <div className="pile-wrap">
          <span className="pile-label">
            {visual.total} {visual.unit}
          </span>
          <Dots count={visual.total} />
        </div>
        <div className="sample-group">
          <span className="group-label">1 group</span>
          <Dots count={visual.groupSize} />
        </div>
        {strategy === "repeated-subtraction" ? (
          <p className="model-note">
            Subtract {visual.groupSize} until you reach 0.
          </p>
        ) : null}
        {strategy === "inverse" ? (
          <p className="model-note">
            Think: ? × {visual.groupSize} = {visual.total}.
          </p>
        ) : null}
        {strategy === "skip-count" ? (
          <p className="model-note">
            Count by {visual.groupSize} until you reach {visual.total}.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "fraction-bar") {
    return (
      <div className="model model-fraction">
        <FractionBar
          parts={visual.parts}
          shaded={visual.shaded}
          unit={visual.unit}
        />
        {strategy === "fraction-parts" ? (
          <p className="model-note">
            {visual.shaded} shaded parts out of {visual.parts} equal parts.
          </p>
        ) : null}
        {strategy === "unit-fractions" ? (
          <p className="model-note">
            Each part is 1/{visual.parts}. Count the shaded parts.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "fraction-circle") {
    return (
      <div className="model model-fraction">
        <FractionCircle
          parts={visual.parts}
          shaded={visual.shaded}
          unit={visual.unit}
        />
        {strategy === "fraction-parts" ? (
          <p className="model-note">
            The whole is cut into {visual.parts} equal parts.
          </p>
        ) : null}
        {strategy === "unit-fractions" ? (
          <p className="model-note">
            Each slice is 1/{visual.parts} of the whole.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "fraction-number-line") {
    return (
      <div className="model model-fraction">
        <FractionNumberLine
          denominator={visual.denominator}
          mark={visual.mark}
        />
        {strategy === "number-line" ? (
          <p className="model-note">
            Count the equal spaces from 0 to 1. The star is {visual.mark} spaces
            from 0.
          </p>
        ) : null}
        {strategy === "fraction-parts" ? (
          <p className="model-note">
            There are {visual.denominator} equal spaces in the whole.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "fraction-pair") {
    return (
      <div className="model model-fraction">
        <div className="fraction-pair">
          <div className="fraction-pair-item">
            <span className="fraction-side-label">Team A</span>
            <FractionBar
              parts={visual.left.denominator}
              shaded={visual.left.numerator}
              unit={visual.unit}
              label={`${visual.left.numerator}/${visual.left.denominator}`}
            />
          </div>
          <div className="fraction-pair-item">
            <span className="fraction-side-label">Team B</span>
            <FractionBar
              parts={visual.right.denominator}
              shaded={visual.right.numerator}
              unit={visual.unit}
              label={`${visual.right.numerator}/${visual.right.denominator}`}
            />
          </div>
        </div>
        {strategy === "compare-fractions" ? (
          <p className="model-note">
            Both bars are the same whole. Compare how much is shaded.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "fraction-equivalent") {
    return (
      <div className="model model-fraction">
        <div className="fraction-pair">
          <div className="fraction-pair-item">
            <span className="fraction-side-label">Top pizza</span>
            <FractionBar
              parts={visual.from.denominator}
              shaded={visual.from.numerator}
              unit={visual.unit}
              label={`${visual.from.numerator}/${visual.from.denominator}`}
            />
          </div>
          <div className="fraction-pair-item">
            <span className="fraction-side-label">Bottom pizza</span>
            <FractionBar
              parts={visual.toParts}
              shaded={0}
              unit={visual.unit}
              label={`?/${visual.toParts}`}
            />
          </div>
        </div>
        {strategy === "equivalent-fractions" ? (
          <p className="model-note">
            Both pizzas are the same size. The bottom is cut into{" "}
            {visual.toParts} equal slices.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "place-value-chart") {
    return (
      <div className="model model-number">
        <PlaceValueChart value={visual.value} highlight={visual.highlight} />
        {strategy === "place-value" || strategy === "expanded-form" ? (
          <p className="model-note">
            Each place is worth ten times the place to its right.
            {visual.highlight
              ? ` The highlighted digit is in the ${visual.highlight} place.`
              : ""}
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "base-ten-blocks") {
    return (
      <div className="model model-number">
        <BaseTenBlocks
          thousands={visual.thousands}
          hundreds={visual.hundreds}
          tens={visual.tens}
          ones={visual.ones}
          unit={visual.unit}
        />
        {strategy === "place-value" ? (
          <p className="model-note">
            Count each block by its place value, then add the parts.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "expanded-form") {
    return (
      <div className="model model-number">
        <ExpandedForm
          parts={visual.parts}
          missingIndex={visual.missingIndex}
        />
        {strategy === "expanded-form" ? (
          <p className="model-note">
            {visual.missingIndex !== undefined
              ? `The whole number is ${formatValue(visual.value)}. Add the parts you can see.`
              : "Add the place-value parts to build the standard form."}
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "split-calculation") {
    return (
      <div className="model model-number">
        <SplitCalculation
          a={visual.a}
          b={visual.b}
          operation={visual.operation}
          nextStep={visual.nextStep}
          unit={visual.unit}
        />
        {strategy === "partial-sums" ? (
          <p className="model-note">
            Break both numbers into hundreds, tens, and ones. Work one place at
            a time.
          </p>
        ) : null}
        {strategy === "count-up" && visual.operation === "−" ? (
          <p className="model-note">
            Count up from {formatValue(visual.b)} to {formatValue(visual.a)}.
          </p>
        ) : null}
        {strategy === "regroup" ? (
          <p className="model-note">
            Regroup or borrow when a place has too many or too few.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "rounding-line") {
    return (
      <div className="model model-number">
        <RoundingLine
          value={visual.value}
          lower={visual.lower}
          upper={visual.upper}
          step={visual.step}
        />
        {strategy === "round-to-estimate" ? (
          <p className="model-note">
            The number is between the two friendly marks. Pick the closer one.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "estimate") {
    return (
      <div className="model model-number">
        <EstimateTable rows={visual.rows} operations={visual.operations} />
        {strategy === "round-to-estimate" ? (
          <p className="model-note">
            Compute with the friendly numbers to estimate the real answer.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "clock") {
    return (
      <div className="model model-clock">
        <AnalogClock
          hours={visual.hours}
          minutes={visual.minutes}
          label={visual.label}
        />
        {strategy === "read-clock" ? (
          <p className="model-note">
            Short hand: hour. Long hand: minutes. Count each number by 5s.
          </p>
        ) : null}
        {strategy === "minute-count" ? (
          <p className="model-note">
            Count the minute marks by 5s around the clock, then count any extra
            marks one by one.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "clock-pair") {
    return (
      <div className="model model-clock">
        <div className="clock-pair">
          <AnalogClock
            hours={visual.start.hours}
            minutes={visual.start.minutes}
            label={visual.startLabel}
          />
          <span className="clock-arrow" aria-hidden="true">
            →
          </span>
          <AnalogClock
            hours={visual.end.hours}
            minutes={visual.end.minutes}
            label={visual.endLabel}
          />
        </div>
        {strategy === "elapsed-time" || strategy === "count-up" ? (
          <p className="model-note">
            Count on from the start clock to the finish clock.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "clock-duration") {
    return (
      <div className="model model-clock">
        <div className="clock-pair">
          <AnalogClock
            hours={visual.start.hours}
            minutes={visual.start.minutes}
            label="Start"
          />
          <span className="clock-duration-chip">+ {visual.minutes} min</span>
        </div>
        {strategy === "elapsed-time" || strategy === "count-up" ? (
          <p className="model-note">
            Count on {visual.minutes} minutes from the start time.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "ruler") {
    return (
      <div className="model model-ruler">
        <RulerModel scaleMax={visual.scaleMax} lines={visual.lines} />
        {strategy === "ruler-measure" ? (
          <p className="model-note">
            Line up the start, then count the inch marks to the other end.
          </p>
        ) : null}
        {strategy === "estimate-measure" ? (
          <p className="model-note">
            An inch is about the width of a paperclip. Check the marks for the
            exact length.
          </p>
        ) : null}
      </div>
    );
  }

  if (visual.type === "measure") {
    return (
      <div className="model model-measure">
        <MeasureModel
          kind={visual.kind}
          primary={visual.primary}
          secondary={visual.secondary}
          note={visual.note}
        />
        {strategy === "unit-facts" ? (
          <p className="model-note">
            Use the unit facts to change units or compare amounts.
          </p>
        ) : null}
        {strategy === "estimate-measure" ? (
          <p className="model-note">
            Compare each amount with a benchmark you know.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className="model model-fact-family"
      role="img"
      aria-label="Fact family triangle with one number hidden"
    >
      <div className="fact-triangle">
        <div className="fact-node product">{visual.product}</div>
        <div className="fact-bottom">
          <div className={`fact-node ${visual.hidden === "a" ? "hidden" : ""}`}>
            {visual.hidden === "a" ? "?" : visual.a}
          </div>
          <div className={`fact-node ${visual.hidden === "b" ? "hidden" : ""}`}>
            {visual.hidden === "b" ? "?" : visual.b}
          </div>
        </div>
      </div>
      {strategy === "fact-family" || strategy === "inverse" ? (
        <div className="fact-equations">
          <span>
            {visual.hidden === "a" ? "?" : visual.a} ×{" "}
            {visual.hidden === "b" ? "?" : visual.b} = {visual.product}
          </span>
          <span>
            {visual.product} ÷ {visual.hidden === "a" ? "?" : visual.a} ={" "}
            {visual.hidden === "b" ? "?" : visual.b}
          </span>
          <span>
            {visual.product} ÷ {visual.hidden === "b" ? "?" : visual.b} ={" "}
            {visual.hidden === "a" ? "?" : visual.a}
          </span>
        </div>
      ) : null}
    </div>
  );
}
