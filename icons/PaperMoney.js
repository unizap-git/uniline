'use strict';

var React = require('react');

function PaperMoney(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,5H9c-3.8,0-7,3.2-7,7v24c0,3.8,3.2,7,7,7h30c3.8,0,7-3.2,7-7V12c0-3.8-3.2-7-7-7ZM29.2,19.2h1.6c1.2,0,2,0.8,2,2s-0.8,2-2,2h-1.6c-0.8,3.4-3.6,6.2-7.2,6.8l3.4,3.4c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-6.8-6.8c-0.6-0.6-0.8-1.4-0.4-2.2s1-1.2 1.8-1.2h3.4c2,0,3.6-1.2,4.4-2.8h-7.8c-1.2,0-2-0.8-2-2s0.8-2,2-2h7.8c-0.8-1.6-2.4-2.8-4.4-2.8h-3.4c-1.2,0-2-0.8-2-2s0.8-2,2-2h13.6c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2.8c0.6 0.8 1 1.8 1.2,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M37.6,8.6H10.4c-2.5,0-4.5,2-4.5,4.5v21.8c0,2.5,2,4.5,4.5,4.5h27.3c2.5,0,4.5-2,4.5-4.5V13.1c0-2.5-2-4.5-4.5-4.5Z"/>   <path d="M30.8,14.3h-13.5M30.8,21.1h-13.5M24,34.4l-6.7-6.7h3.2c3.7,0,6.7-3,6.7-6.7s-3-6.7-6.7-6.7"/>';
    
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

module.exports = PaperMoney;
