'use strict';

var React = require('react');

function HealthProducts(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,12v-5c0-1.6-1.4-3-3-3h-12c-1.6,0-3 1.4-3,3v5" fill="none"/>   <g>     <circle cx="24" cy="32" r="3" fill="__FILL_COLOR__"/>     <path d="M39.6,16.6l-5-5.8c-0.4-0.4-1-0.6-1.6-0.6H15c-0.6,0-1.2 0.2-1.6 0.6l-5,5.8c-0.4 0.4-0.4 0.8-0.4 1.4v20.2c0,0.4,0,1 0.4 1.2l5,6c0.4 0.4 1 0.8 1.6 0.8h18c0.6,0,1.2-0.2 1.6-0.8l5-6c0.4-0.4 0.4-0.8 0.4-1.2v-20.2c0-0.4,0-1-0.4-1.4ZM24,39c-3.8,0-7-3.2-7-7s3.2-7,7-7,7,3.2,7,7-3.2,7-7,7ZM29,22h-10c-1.2,0-2-0.8-2-2s0.8-2,2-2h10c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33 12H15L10 17.8428V38.0919L15 44H33L38 38.0919V17.8428L33 12Z"/><path d="M19 20H23.5455H29"/><path d="M33 12V7C33 5.34315 31.6569 4 30 4H18C16.3431 4 15 5.34315 15 7V12"/><circle cx="24" cy="32" r="5"/>';
    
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

module.exports = HealthProducts;
