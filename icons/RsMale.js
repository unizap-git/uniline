'use strict';

var React = require('react');

function RsMale(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44.8,13.4c-0.8-0.8-1.8-1.4-3-1.4H6.2c-1.2,0-2.2 0.4-3 1.4-0.8 0.8-1.2,2-1,3.2l2.4,18c0.2,2,2,3.4,4,3.4h30.6c2,0,3.6-1.4,4-3.4l2.4-18c0-1.2,0-2.4-1-3.2ZM9,22c0-1.2 0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2c-1.2,0-2-0.8-2-2ZM17,30h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM17,22c0-1.2 0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2c-1.2,0-2-0.8-2-2ZM25,30h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM25,22c0-1.2 0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2c-1.2,0-2-0.8-2-2ZM33,30h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM37,24h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4.30958 16.2702C4.14582 15.0694 5.07926 14 6.29124 14H41.7088C42.9207 14 43.8542 15.0694 43.6904 16.2702L41.2359 34.2702C41.1007 35.2612 40.2544 36 39.2542 36H8.74578C7.74564 36 6.89925 35.2612 6.76412 34.2702L4.30958 16.2702Z"/><path d="M19 22H21"/><path d="M23 28H25"/><path d="M11 22H13"/><path d="M15 28H17"/><path d="M27 22H29"/><path d="M31 28H33"/><path d="M35 22H37"/>';
    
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

module.exports = RsMale;
