import React from 'react';
import Profile from '../../components/Profile';
import { MY_BUS, MY_ROUTE, MY_STOP } from './common';

export default () => <Profile details={[['Bus', MY_BUS], ['Route', MY_ROUTE], ['Boarding stop', MY_STOP]]} />;
