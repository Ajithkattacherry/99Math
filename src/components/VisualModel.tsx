import type { CSSProperties } from "react";
import type { Challenge } from "../lib/webWarehouse";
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
