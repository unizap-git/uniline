'use strict';

var React = require('react');

function Pill(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43.8,24L24,4.2c-2-2-5.2-2-7,0l-12.8,12.8c-1 1-1.4,2.2-1.4,3.6s0.6,2.6 1.4,3.6l19.8,19.8c1 1,2.2 1.4,3.6 1.4s2.6-0.6,3.6-1.4l12.8-12.8c1-1 1.4-2.2 1.4-3.6s-0.6-2.6-1.4-3.6ZM16.2,21.8c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8ZM23.2,17.6c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8ZM19,13.4c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8s-2,0.8-2.8,0c-0.8-0.8-0.8-2,0-2.8ZM20.4,26.2c-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0,0.8,2,0,2.8ZM24.8,30.4c-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0,0.8,2,0,2.8ZM29,34.6c-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0c0.8 0.8 0.8,2,0,2.8ZM30.4,24.8c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8ZM34.6,29c-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8 0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5.61497 22.5852C4.4434 21.4136 4.4434 19.5141 5.61497 18.3425L18.3429 5.61463C19.5145 4.44305 21.414 4.44305 22.5855 5.61462L42.3845 25.4136C43.5561 26.5852 43.5561 28.4847 42.3845 29.6563L29.6566 42.3842C28.485 43.5557 26.5855 43.5557 25.414 42.3842L5.61497 22.5852Z"/><circle cx="14.8079" cy="20.4648" r="2" transform="rotate(-45 14.8079 20.4648)"/><circle cx="23.2928" cy="28.9492" r="2" transform="rotate(-45 23.2928 28.9492)"/><circle cx="19.0501" cy="24.707" r="2" transform="rotate(-45 19.0501 24.707)"/><circle cx="27.5364" cy="33.1934" r="2" transform="rotate(-45 27.5364 33.1934)"/><circle cx="20.4642" cy="14.8066" r="2" transform="rotate(-45 20.4642 14.8066)"/><circle cx="28.95" cy="23.293" r="2" transform="rotate(-45 28.95 23.293)"/><circle cx="24.7073" cy="19.0508" r="2" transform="rotate(-45 24.7073 19.0508)"/><circle cx="33.1927" cy="27.5352" r="2" transform="rotate(-45 33.1927 27.5352)"/>';
    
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

module.exports = Pill;
