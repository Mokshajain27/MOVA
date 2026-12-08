import React from 'react';
import TrackingView from '../../components/TrackingView';
import { MY_BUS, MY_STOP } from './common';

export default () => <TrackingView title="Live Bus Tracking" initial={MY_BUS} etaStop={MY_STOP} />;
