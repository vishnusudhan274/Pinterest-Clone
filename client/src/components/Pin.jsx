import React from 'react';

export default function Pin({ pin }){
  return (
    <div style={{margin:8, width:240}}>
      <img src={pin?.image || ''} alt={pin?.title} style={{width:'100%', borderRadius:8}} />
      <div>{pin?.title}</div>
    </div>
  );
}
