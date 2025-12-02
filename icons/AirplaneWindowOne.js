'use strict';

var React = require('react');

function AirplaneWindowOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30.4,32l6.6-24.2c0.4-1.6,2-2.6,3.6-2.2h0c1.6 0.4,2.6,2,2.2,3.6l-6,22.8" fill="none"/>   <path d="M36,32v6H13c-1.6,0-3-1.4-3-3s1.4-3,3-3h23Z" fill="__FILL_COLOR__"/>   <path d="M21,44h8" fill="none"/>   <path d="M11,2c-3.8,0-7,3.2-7,7v10c0,3.8,3.2,7,7,7s7-3.2,7-7v-10c0-3.8-3.2-7-7-7Z" fill="__FILL_COLOR__"/>   <path d="M16,12H6c-1.2,0-2,0.8-2,2s0.8,2,2,2h10c1.2,0,2-0.8,2-2s-0.8-2-2-2Z" fill="__FILL_COLOR__"/>   <path d="M6,21c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M16,21c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M30.3489 32L36.8554 7.7176C37.2842 6.1172 38.9292 5.16746 40.5296 5.59628V5.59628C42.13 6.02511 43.0798 7.67012 42.6509 9.27052L36.5606 32"/><path d="M36 32L36 38L13 38C11.3431 38 10 36.6569 10 35C10 33.3431 11.3431 32 13 32L36 32Z"/><path d="M21 44H29"/><rect x="6" y="4" width="10" height="20" rx="5"/><path d="M6 14L16 14"/><path d="M6 9L6 19"/><path d="M16 9V19"/>';
    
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

module.exports = AirplaneWindowOne;
