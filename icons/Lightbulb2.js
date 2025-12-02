'use strict';

var React = require('react');

function Lightbulb2(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M14.2,8.2c5.4-5.4,14.4-5.4,19.8,0,2.6,2.6,4.2,6.2,4.2,10,0,4.8-2.4,7.8-4.4,10.2h0c-2,2.6-3.6,4.6-3.6,7.8s-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2,0-3.2-1.6-5.2-3.6-7.8h0c-2-2.6-4.4-5.6-4.4-10.2,0-3.8 1.4-7.2,4.2-9.8ZM18,42c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2ZM21.2,15.2c0.8-0.8 1.8-1.2,2.8-1.2 1.2,0,2-0.8,2-2s-0.8-2-2-2c-4.4,0-8,3.6-8,8s0.8,2,2,2,2-0.8,2-2c0-1 0.4-2,1.2-2.8Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M18,18c0-3.3,2.7-6,6-6M20,42.1h8M28,36c0-8.2,8-9.8,8-18.1s-5.4-12-12-12-12,5.4-12,12,8,10,8,18.1h8Z"/>';
    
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

module.exports = Lightbulb2;
