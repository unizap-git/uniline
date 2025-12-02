'use strict';

var React = require('react');

function Creative(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM18.4,10.6h11.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-11.4c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM34.8,26.6l-4,4,1,5.4c0,0.8,0,1.6-0.8,2-0.6 0.4-1.4 0.6-2.2,0l-5-2.6-5,2.6c-0.2,0-0.6 0.2-1 0.2s-0.8,0-1.2-0.4c-0.6-0.4-1-1.2-0.8-2l1-5.4-4-4c-0.6-0.6-0.8-1.4-0.6-2,0.2-0.8 0.8-1.2 1.6-1.4l5.6-0.8,2.4-5c0.4-0.6 1-1.2 1.8-1.2h0c0.8,0,1.4 0.4 1.8 1.2l2.4,5,5.6 0.8c0.8,0,1.4 0.6 1.6 1.4 0.2 0.8,0,1.6-0.6,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 39V9.00003C42 7.34317 40.6569 6.00003 39 6.00003L9 6C7.34314 6 5.99999 7.34315 6 9.00001L6.00006 39C6.00006 40.6569 7.3432 42 9.00005 42H39C40.6569 42 42 40.6569 42 39Z"/><path d="M23.9994 18.3159L21.1038 24.2264L14.5264 25.1801L19.2911 29.8383L18.1521 36.3159L23.9994 33.1987L29.8479 36.3159L28.7173 29.8383L33.4737 25.1801L26.9328 24.2264L23.9994 18.3159Z"/><path d="M18.3159 12.6316H29.6843"/>';
    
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

module.exports = Creative;
