'use strict';

var React = require('react');

function MallBag(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,12.6l-5.6-7.6H11.6l-5.6,7.6h0" fill="none"/>   <path d="M42,10.6H6c-1.2,0-2,0.8-2,2v28.4c0,2.2 1.8,4,4,4h32c2.2,0,4-1.8,4-4V12.6c0-1.2-0.8-2-2-2ZM24,28.8c-5.2,0-9.6-4.4-9.6-9.6s0.8-2,2-2,2,0.8,2,2c0,3,2.4,5.6,5.6,5.6s5.6-2.6,5.6-5.6 0.8-2,2-2,2,0.8,2,2c0,5.2-4.2,9.6-9.6,9.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 12.6001V41.0001C6 42.1047 6.89543 43.0001 8 43.0001H40C41.1046 43.0001 42 42.1047 42 41.0001V12.6001H6Z"/><path d="M42 12.6L36.3333 5H11.6667L6 12.6V12.6"/><path d="M31.5554 19.2002C31.5554 23.3976 28.1727 26.8002 23.9999 26.8002C19.8271 26.8002 16.4443 23.3976 16.4443 19.2002"/>';
    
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

module.exports = MallBag;
