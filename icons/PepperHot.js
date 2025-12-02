'use strict';

var React = require('react');

function PepperHot(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30.2,6c1.4-1.8,4.2-2.8,6.6-1.2,2,1.4,3.4,4.4 1.6,6.8l-2.2,3.8c1 1 1.6,2.4,2,4h0s0,0,0,0c0.4 1.4,0,3-0.2,4.4h-9v-4c0-1.2-0.8-2-2-2h-5.2c1.2-1.6,2.2-3,3.6-3.8,2-1.4,4-1.8,6-1.2 0.4,0,1 0.2 1.4 0.4l2.2-3.8s0,0,0,0c0,0,0-0.4,0-0.6,0-0.2-0.2-0.6-0.6-0.8,0,0-0.4,0-0.6,0-0.2,0-0.6 0.2-0.8 0.6,0,0.2-0.4 0.4-0.6 0.6h0c-1 0.6-2.2 0.4-2.8-0.6-0.6-0.8-0.2-2,0.6-2.6ZM19.6,22c-2.6,5.2-5,8-8,10.6h0c-0.6 0.6-1.4 1.4-2.4,2.2-2,1.8-2.2,4.8-0.6,7 1.6,2,4.2,2.8,6.6,2h0c3.2-1.4,7.8-3.6,10.6-5.6h0s0,0,0,0c4.2-3.2,7.4-6.4,9.6-9.4,0,0,0.2-0.4 0.4-0.6h-9c-1.2,0-2-0.8-2-2v-4s-5.4,0-5.4,0Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M22.2,21.9c3-6.1,6.2-7.7,9-7s4.6,2,5.3,5.2c.9,4.2-3.5,9.9-11.7,16.4-2.4,1.8-7,4-10.1,5.4-1.4.6-3.2.1-4.2-1.3-1-1.4-.8-3.2.5-4.4.8-.9,1.5-1.5,2.2-2.1,3.3-3,5.9-6.1,8.9-12.2ZM22.2,21.9h6v4h6M34.5,14.9l2.5-4.3c.9-1.4.3-3.2-1.1-4.1-1.4-.9-3.2-.3-4.1,1.1h-.2"/>';
    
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

module.exports = PepperHot;
