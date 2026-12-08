import React from 'react';
import { PageHead } from '../components/ui';

export default function PlannedPage({ title }) {
  return (
    <>
      <PageHead title={title} sub="Not built yet" />
      <div className="card"><p>This screen is scheduled for a later build phase.</p></div>
    </>
  );
}
