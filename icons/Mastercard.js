'use strict';

var React = require('react');

function Mastercard(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M8,8c-2.2,0-4,1.8-4,4v24c0,2.2 1.8,4,4,4h32c2.2,0,4-1.8,4-4V12c0-2.2-1.8-4-4-4H8ZM18.4,32.2c-4.6,0-8.2-3.8-8.2-8.2,0-4.6,3.8-8.2,8.2-8.2 0.6,0,1.4,0,2,0.2-2,2.2-3,5-3,8,0,3 1.2,5.8,3,8-0.6,0-1.4 0.2-2,0.2ZM21.4,24c0-2.4 1-4.6,2.6-6,1.6 1.6,2.6,3.8,2.6,6,0,2.2-1,4.4-2.6,6-1.6-1.6-2.6-3.8-2.6-6ZM30.6,24c0,3-1,5.8-3,8,4.4 1.2,9-1.6,10-6s-1.6-9-6-10c-1.4-0.4-2.8-0.4-4.2,0,2,2.2,3,5,3,8h0Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42.2,13.1v21.8c0,2-1.6,3.6-3.6,3.6H9.4c-2,0-3.6-1.6-3.6-3.6V13.1c0-2,1.6-3.6,3.6-3.6h29.1c2,0,3.6,1.6,3.6,3.6Z"/>   <path d="M25.8,24c0,3.1-2.2,5.6-5.3,5.6s-5.6-2.2-5.6-5.3v-.5c0-3.1,2.7-5.3,5.6-5.3s5.1,2.4,5.3,5.3v.2Z"/>   <path d="M24,20c2.2-2,5.6-1.8,7.6.4s1.8,5.6-.4,7.6c-2,1.8-5.3,1.8-7.3,0"/>';
    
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

module.exports = Mastercard;
