import React, { ChangeEventHandler, useCallback, useState } from 'react';
import { useDebouncedCallback } from 'use-debounce';
import { Form } from 'react-bootstrap';

type Props = {
  min: number;
  max: number;
  onChange: (values: { min: number; max: number }) => void;
};

const DualSlider = ({ min, max, onChange }: Props) => {
  const [slideInfo, setSlideInfo] = useState({ min, max });

  const onCommitSliderChanges = useDebouncedCallback(() => {
    onChange(slideInfo);
  }, 500);

  const onSliderChanged: ChangeEventHandler<HTMLInputElement> = useCallback(
    (e) => {
      const name = e.target.name as 'min' | 'max';
      const updatedValue = parseInt(e.target.value, 10);

      setSlideInfo((v) => ({
        ...v,
        [name]: updatedValue,
      }));
      onCommitSliderChanges();
    },
    [setSlideInfo, onCommitSliderChanges],
  );

  return (
    <div className="range-slider col-xl-11 col-lg-11">
      <div className="range-slider-wrapper">
        <Form.Control
          as="input"
          type="range"
          name="min"
          bsPrefix="form-range"
          className="input-control"
          value={slideInfo.min}
          min={0}
          max={9999}
          onChange={onSliderChanged}
        />
        <Form.Control
          as="input"
          type="range"
          min={0}
          max={9999}
          name="max"
          onChange={onSliderChanged}
          value={slideInfo.max}
          bsPrefix="form-range"
          className="input-control"
        />
      </div>
    </div>
  );
};

export default DualSlider;
