'use strict';

var React = require('react');

function Clear(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M20,6h8v8h15v8H5v-8h15V6Z" fill="none"/>   <path d="M40,20H8c-1.2,0-2,0.8-2,2v18c0,1.2 0.8,2,2,2h32c1.2,0,2-0.8,2-2v-18c0-1.2-0.8-2-2-2ZM18,39.8c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6ZM26,39.8c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6ZM34,39.8c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6Z" fill="__FILL_COLOR__"/>   <path d="M36,42H12c-1.2,0-2-0.8-2-2s0.8-2,2-2h24c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M20 5.91406H28V13.9141H43V21.9141H5V13.9141H20V5.91406Z"/><path d="M8 40H40V22H8V40Z"/><path d="M16 39.8976V33.9141"/><path d="M24 39.8977V33.8977"/><path d="M32 39.8976V33.9141"/><path d="M12 40H36"/>';
    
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

module.exports = Clear;
