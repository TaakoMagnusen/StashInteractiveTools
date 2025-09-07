import React, { useState } from 'react';
import { SceneDataFragment } from '../generated-graphql';
import { InteractiveToolsProvider, useInteractiveTools } from '../hooks';
import StrokeSlider from './StrokeSlider';
import SyncSlider from './SyncSlider';
import ScriptChooser from './ScriptChooser';
import { ModifyScript } from './ModifyScript';
import TCodeDeviceManager from './TCodeDeviceManager';

type Props = {
  scene: SceneDataFragment;
};

type InteractiveToolsContentProps = {
  setIsTCodeConnected: React.Dispatch<React.SetStateAction<boolean>>;
};

const InteractiveToolsContent = ({
  setIsTCodeConnected,
}: InteractiveToolsContentProps) => {
  const { currentPaths, onChange, entries, defaultPaths } =
    useInteractiveTools();

  return (
    <div className="stash-interactive-tools">
      <dl className="container  details-list">
        <ScriptChooser
          value={currentPaths.src || ''}
          defaultScript={defaultPaths.src || ''}
          onChange={onChange}
          options={entries}
        />
        <StrokeSlider />
        <SyncSlider />
      </dl>
      <ModifyScript />
      <TCodeDeviceManager onConnectionChange={setIsTCodeConnected} />
    </div>
  );
};
export const InteractiveToolsTab = (props: Props) => {
  const [isTCodeConnected, setIsTCodeConnected] = useState(false);
  return (
    <InteractiveToolsProvider
      scene={props.scene}
      isTCodeConnected={isTCodeConnected}
    >
      <InteractiveToolsContent setIsTCodeConnected={setIsTCodeConnected} />
    </InteractiveToolsProvider>
  );
};
