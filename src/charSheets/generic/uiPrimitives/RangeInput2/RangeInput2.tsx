import React, { memo, useCallback, useMemo } from "react";
import * as R from "ramda";
import classNames from "classnames";

import "./RangeInput2.css";

interface RangeInput2Props<DataContext> {
  max: number;
  value: number;
  dataContext: DataContext;
  name: string;
  className?: string;
  splitEvery?: number;
  variant?: "circle" | "square";
  multiplier?: number;

  onClick(value: number, dataContext: DataContext): void;
}

export const RangeInput2 = memo(function RangeInput2<DataContext>(
  props: RangeInput2Props<DataContext>,
) {
  const {
    max,
    value,
    dataContext,
    onClick,
    className,
    name,
    splitEvery,
    variant = "circle",
    multiplier = 1,
  } = props;

  const onClickWrapper = useCallback(
    function (event: React.MouseEvent<HTMLInputElement, MouseEvent>) {
      const { index } = event.currentTarget.dataset;
      const indexNum = Number(index);
      const next = indexNum === value ? Math.max(0, indexNum - 1) : indexNum;
      const group = event.currentTarget.parentElement;
      onClick(next, dataContext);
      if (event.detail === 0 && next !== indexNum) {
        requestAnimationFrame(() => {
          group
            ?.querySelector<HTMLInputElement>(":checked")
            ?.focus({ preventScroll: true });
        });
      }
    },
    [value, onClick, dataContext],
  );

  const style = useMemo(
    () =>
      ({
        "--columns": splitEvery ?? max,
        "--scale": multiplier,
      }) as React.CSSProperties,
    [splitEvery, max, multiplier],
  );

  const onChange = useCallback(() => {}, []);

  return (
    <div
      className={classNames(
        "RangeInput2 tw-text-center tw-leading-4 print:tw-leading-3",
        className,
      )}
    >
      <div className="rating-grid" style={style}>
        {R.range(0, max + 1).map((index) => {
          return (
            <input
              className={classNames("range-input-checkbox tw-flex-1", {
                "tw-sr-only": index === 0,
              })}
              key={`${index}`}
              type="radio"
              name={name}
              title={String(index)}
              onClick={onClickWrapper}
              data-index={index}
              data-variant={variant}
              checked={index === Math.min(max, Math.max(0, value))}
              onChange={onChange}
            />
          );
        })}
      </div>
    </div>
  );
});
