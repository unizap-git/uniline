'use strict';

var React = require('react');

function Drumstick(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M14.2,33.8l-1.4,9.8-8.4-8.4,9.8-1.4Z" fill="__FILL_COLOR__"/>   <path d="M24,7l-9.8,9.8c-4.6,4.6-4.6,12.2,0,17h0c4.6,4.6,12.2,4.6,17,0l9.8-9.8" fill="none"/>   <path d="M38.8,9c-2.6-2.6-5.4-4.4-8.4-5-3.2-0.8-6-0.4-8,1.6-3.6,3.6-2,10.8,3.6,16.2,2.6,2.6,5.4,4.4,8.4,5 1 0.2,2,0.4,2.8 0.4,2,0,3.8-0.6,5-2,3.6-3.6,2-10.8-3.6-16.2ZM28.6,10c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8-2,0.8-2.8,0-0.8-2,0-2.8ZM32.8,18.4c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8,2-0.8,2.8,0,0.8,2,0,2.8ZM38.6,19.8c-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.1508 33.8198L12.7366 43.7193L4.25135 35.234L14.1508 33.8198Z"/><path d="M24.0498 6.9502L14.1503 16.8497C9.46402 21.536 9.46402 29.134 14.1503 33.8203V33.8203C18.8366 38.5065 26.4346 38.5065 31.1209 33.8203L41.0204 23.9208"/><ellipse cx="32.5355" cy="15.435" rx="12" ry="7" transform="rotate(45 32.5355 15.435)"/><circle cx="30.0605" cy="11.3983" r="2" transform="rotate(45 30.0605 11.3983)"/><circle cx="37.1318" cy="18.4691" r="2" transform="rotate(45 37.1318 18.4691)"/><circle cx="31.4746" cy="17.055" r="2" transform="rotate(45 31.4746 17.055)"/>';
    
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

module.exports = Drumstick;
