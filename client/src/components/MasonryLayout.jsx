import React from 'react';
import Pin from './Pin';

export default function MasonryLayout({ pins=[] }){
  return (
    <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
      {pins.map(p=> <Pin key={p._id || p.id} pin={p} />)}
    </div>
  );
}
