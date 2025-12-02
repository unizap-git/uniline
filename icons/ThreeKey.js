'use strict';

var React = require('react');

function ThreeKey(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM24,36c-2.6,0-4.8-1-6.4-2.8-0.8-0.8-0.6-2,0-2.8 0.8-0.8,2-0.6,2.8,0,0.6 0.6 1.6 1.4,3.6 1.4s3-0.6,3-3-3.2-4-5-4-1.4-0.4-1.8-1.2c-0.4-0.6-0.2-1.6 0.2-2.2l4.4-5.8h-6c-1.2,0-2-0.8-2-2s0.8-2,2-2h10c0.8,0,1.4 0.4 1.8 1.2 0.4 0.6 0.2 1.6-0.2,2.2l-5,6.4c3.4 1.2,5.4,3.8,5.4,7.4s-3.6,7-7,7Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M19 14H29L22 23C26 23 29 25 29 29C29 33 26 34 24 34C21.619 34 20 33 19 31.9"/>';
    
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

module.exports = ThreeKey;
