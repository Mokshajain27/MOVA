import React from 'react';
import IncidentCenter from '../../components/IncidentCenter';

export default () => <IncidentCenter role="CONDUCTOR" title="SOS / Incident Reporting" formTitle="Report an incident" prefix="Incident"
  types={['Medical', 'Passenger dispute', 'Safety hazard', 'Property damage', 'Other']} />;
