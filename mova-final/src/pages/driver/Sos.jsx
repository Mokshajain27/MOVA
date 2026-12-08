import React from 'react';
import IncidentCenter from '../../components/IncidentCenter';
import { useLocationShare } from '../../context/LocationShareContext';

export default function Sos() {
  const { share } = useLocationShare();
  return <IncidentCenter role="DRIVER" title="SOS / Breakdown" formTitle="Report a breakdown" prefix="Breakdown"
    types={['Engine', 'Tyre', 'Brakes', 'Electrical', 'Other']} position={share.position} />;
}
