'use strict';

var React = require('react');

function ArrowTrendingDown(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M3.4,11c0.6-0.6 1.6-0.6,2.2,0l12.4,12.4,7.6-7.6c0.6-0.6 1.4-0.6,2,0,4.4,3.4,7.6,8.2,9.2,13.6l0.6,2.2,4.6-7.8c0.4-0.8 1.4-1,2-0.6s1 1.4 0.6,2c0,0,0,0,0,0l-6.4,11c-0.4 0.8-1.4 1-2,0.6,0,0,0,0,0,0l-11-6.4c-0.8-0.4-1-1.4-0.6-2,0.4-0.8 1.4-1,2-0.6l7.8,4.6-0.6-2.2c-1.2-4.4-3.6-8.2-7-11.2l-7.6,7.6c-0.6 0.6-1.6 0.6-2.2,0L3.4,13c-0.6-0.6-0.6-1.6,0-2.2,0,0,0,0,0,0h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5.8,12.9l12.6,12.6,8-8c3.9,3,6.8,7.2,8.1,12l1.5,5.4M36,34.9l6-10.3M36,34.9l-10.3-6"/>';
    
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

module.exports = ArrowTrendingDown;
