import React, { useState, useEffect } from 'react';
import { connect, disconnect } from '../utils/tcodeService';
import { useInteractiveTools } from '../hooks';
import TCodeSettingsComponent from './TCodeSettings';

type Props = {
  onConnectionChange: (isConnected: boolean) => void;
};

const TCodeDeviceManager = ({ onConnectionChange }: Props) => {
  console.log('TCodeDeviceManager: Component rendered.');
  const [isConnected, setIsConnected] = useState(false);
  const { tcodeSettings, setTCodeSettings, tcodeDeviceAddress } = useInteractiveTools();

  console.log('TCodeDeviceManager: tcodeDeviceAddress from hook:', tcodeDeviceAddress);

  const handleStatusChange = (status: boolean) => {
    console.log('TCodeDeviceManager: handleStatusChange called with status:', status);
    setIsConnected(status);
    onConnectionChange(status);
  };

  useEffect(() => {
    console.log('TCodeDeviceManager: useEffect triggered.');
    if (tcodeDeviceAddress) {
      console.log(`TCodeDeviceManager: Attempting to auto-connect to T-Code device at ${tcodeDeviceAddress}`);
      connect(tcodeDeviceAddress, handleStatusChange);
    } else {
      console.log('TCodeDeviceManager: No tcodeDeviceAddress found, skipping auto-connect.');
    }
  }, [tcodeDeviceAddress, onConnectionChange]);

  const handleConnect = () => {
    console.log('TCodeDeviceManager: handleConnect called. Current isConnected:', isConnected);
    if (isConnected) {
      console.log('TCodeDeviceManager: Disconnecting...');
      disconnect();
      handleStatusChange(false);
    } else if (tcodeDeviceAddress) {
      console.log(`TCodeDeviceManager: Connecting to ${tcodeDeviceAddress}...`);
      connect(tcodeDeviceAddress, handleStatusChange);
    } else {
      console.log('TCodeDeviceManager: Cannot connect, no tcodeDeviceAddress.');
    }
  };

  return (
    <div className="tcode-device-manager">
      <h3>T-Code Device</h3>
      <div className="device-connection">
        <input
          type="text"
          value={tcodeDeviceAddress}
          placeholder="Device address from settings"
          disabled={true}
        />
        <button onClick={handleConnect} disabled={!tcodeDeviceAddress}>
          {isConnected ? 'Disconnect' : 'Connect'}
        </button>
      </div>
      {isConnected && (
        <TCodeSettingsComponent
          settings={tcodeSettings}
          onChange={setTCodeSettings}
        />
      )}
    </div>
  );
};

export default TCodeDeviceManager;
