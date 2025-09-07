import React from 'react';
import { TCodeSettings } from '../hooks/useInteractiveTools';
import SyncSlider from './SyncSlider';
import DualSlider from './DualSlider';

type Props = {
  settings: TCodeSettings;
  onChange: (settings: TCodeSettings) => void;
};

const TCodeSettingsComponent = ({ settings, onChange }: Props) => {
  const handleSyncChange = (value: number) => {
    onChange({ ...settings, sync: value });
  };

  const handleAxisChange = (
    axis: string,
    values: { min: number; max: number },
  ) => {
    onChange({
      ...settings,
      axes: {
        ...settings.axes,
        [axis]: {
          ...settings.axes[axis as keyof typeof settings.axes],
          min: values.min,
          max: values.max,
        },
      },
    });
  };

  const handleEnabledChange = (axis: string, enabled: boolean) => {
    onChange({
      ...settings,
      axes: {
        ...settings.axes,
        [axis]: {
          ...settings.axes[axis as keyof typeof settings.axes],
          enabled,
        },
      },
    });
  };

  return (
    <div className="tcode-settings">
      <h4>Axis Settings</h4>
      <SyncSlider />
      <div className="axis-settings">
        {Object.keys(settings.axes).map((axis) => (
          <div key={axis} className="axis-setting">
            <h5>{axis}</h5>
            <input
              type="checkbox"
              checked={
                settings.axes[axis as keyof typeof settings.axes].enabled
              }
              onChange={(e) => handleEnabledChange(axis, e.target.checked)}
            />
            <DualSlider
              min={settings.axes[axis as keyof typeof settings.axes].min}
              max={settings.axes[axis as keyof typeof settings.axes].max}
              onChange={(values) => handleAxisChange(axis, values)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TCodeSettingsComponent;
