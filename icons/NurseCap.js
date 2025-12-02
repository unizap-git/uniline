'use strict';

var React = require('react');

function NurseCap(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.2,17.2c-2-2.2-9.2-9.2-21.2-9.2S4.8,15,2.8,17.2c-0.8 0.8-1,2-0.4,3l7.4,17.4c0.4 0.8 1 1.4 1.8 1.6 0.8 0.2 1.6 0.2,2.4,0,1.8-0.8,5.4-2.2,10.2-2.2s8.4 1.4,10.2,2.2c0.4 0.2 0.8 0.4 1.4 0.4s0.8,0,1.2-0.2c0.8-0.2 1.4-1 1.8-1.6l7.4-17.4c0.4-1 0.2-2.2-0.4-3ZM28,26h-2v2c0,1.2-0.8,2-2,2s-2-0.8-2-2v-2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-2c0-1.2 0.8-2,2-2s2,0.8,2,2v2h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 10C12.7433 10 5.98524 16.7481 4.37521 18.5579C4.1348 18.8281 4.0869 19.2064 4.22726 19.5397L11.5526 36.9373C11.7887 37.4982 12.4705 37.7313 13.0196 37.4691C14.8237 36.6075 18.876 35 24 35C29.124 35 33.1763 36.6075 34.9804 37.4691C35.5295 37.7313 36.2113 37.4982 36.4474 36.9373L43.7727 19.5397C43.9131 19.2064 43.8652 18.8281 43.6248 18.5579C42.0148 16.7481 35.2568 10 24 10Z"/><path d="M20 24.001L28 24.001"/><path d="M24 20V28"/>';
    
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

module.exports = NurseCap;
