'use strict';

var React = require('react');

function ArrowTrendingUp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30.4,12.6c0.2-0.8 1.2-1.2,2-0.8l11.8,4.6c0.8 0.2 1.2 1.2 0.8,2,0,0,0,0,0,0l-4.6,11.8c-0.2 0.8-1.2 1.2-2,1-0.8-0.2-1.2-1.2-1-2,0,0,0,0,0,0l3.2-8.6-2.2 1c-4.8,2-8.6,5.8-10.8,10.4-0.4 0.8-1.2 1-2,0.6,0,0-0.2,0-0.4-0.2l-7.6-7.6-12.4,12.4c-0.6 0.6-1.6 0.6-2.2,0-0.6-0.6-0.6-1.6,0-2l13.6-13.6c0.6-0.6 1.6-0.6,2.2,0l7.2,7.2c2.6-4.4,6.6-7.8,11.4-10l2.2-1-8.6-3.2c-0.8-0.2-1.2-1.2-0.8-2,0,0,0,0,0,0h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6,34.8l12.4-12.4,7.9,7.9c2.3-4.5,6.1-8.1,10.7-10.2l5-2.2M42.1,17.9l-10.9-4.2M42.1,17.9l-4.2,10.9"/>';
    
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

module.exports = ArrowTrendingUp;
