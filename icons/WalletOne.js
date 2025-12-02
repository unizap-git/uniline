'use strict';

var React = require('react');

function WalletOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45,20v-5c0-2.2-1.8-4-4-4H7c-2.2,0-4,1.8-4,4v22c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4v-6c0,1.2-0.8,2-2,2h-18c-1.2,0-2-0.8-2-2v-11c0-1.2 0.8-2,2-2h18c1.2,0,2,0.8,2,2Z" fill="__FILL_COLOR__"/>   <path d="M43,35c-1.2,0-2-0.8-2-2v-15c0-1.2 0.8-2,2-2s2,0.8,2,2v15c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M32,13c0-5-3.6-6-5-6h-14.4c-3.6,0-4.4,2.8-4.4,4.2v1.8" fill="none"/>   <path d="M27,22v7h14v-7h-14ZM33.6,27c-0.8,0-1.6-0.6-1.6-1.6s0.6-1.6 1.6-1.6 1.6 0.6 1.6 1.6-0.6 1.6-1.6 1.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5" y="13" width="38" height="26" rx="2"/><rect x="25" y="20" width="18" height="11"/><path d="M43 18L43 33"/><path d="M32 13C32 8 28.5 7 27 7C23.6667 7 16.1 7 12.5 7C8.9 7 8 9.86567 8 11.2985V13"/><circle cx="33.5" cy="25.5" r="1.5"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: fill ? undefined : 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: fill ? undefined : 'round',
    strokeLinejoin: fill ? undefined : 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = WalletOne;
