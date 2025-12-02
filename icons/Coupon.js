'use strict';

var React = require('react');

function Coupon(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44.6,21.2c0.8-0.2 1.4-1 1.4-1.8v-10.4c0-1.2-0.8-2-2-2H4c-1.2,0-2,0.8-2,2v10.4c0,0.8 0.6 1.6 1.4 1.8 1.4 0.4,2.4 1.8,2.4,3.4s-1,2.8-2.4,3.4c-0.8 0.2-1.4 1-1.4 1.8v10.4c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-10.4c0-0.8-0.6-1.6-1.4-1.8-1.4-0.4-2.4-1.8-2.4-3.4s1-2.8,2.4-3.4ZM29.4,20.4h1.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-1.4c-0.8,3-3.2,5.4-6.4,6l3,3c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-6.2-6.2c-0.6-0.6-0.8-1.4-0.4-2.2s1-1.2 1.8-1.2h3c1.6,0,3-0.8,3.6-2.2h-6.8c-1.2,0-2-0.8-2-2s0.8-2,2-2h6.8c-0.8-1.2-2-2.2-3.6-2.2h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h12.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2.2c0.4 0.6 0.6 1.4 0.8,2.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6,19.6v-9.3h36v9.3c-1.9.7-3.3,2.5-3.3,4.7s1.4,4,3.3,4.7v9.3H6v-9.3c1.9-.7,3.3-2.5,3.3-4.7s-1.4-4-3.3-4.7Z"/>   <path d="M29.8,17.5h-9.9M29.8,22.5h-9.9M24.8,32.2l-4.9-4.9h2.4c2.7,0,4.9-2.2,4.9-4.9s-2.2-4.9-4.9-4.9"/>';
    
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

module.exports = Coupon;
