'use strict';

var React = require('react');

function SchoolFlag(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M30,8c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v6c0,1.2-0.8,2-2,2h-8v26h-16V15.8l-2.8,2c-1 0.6-2.2 0.4-2.8-0.6-0.6-1-0.4-2.2 0.6-2.8l12-8c0.6-0.4 1.6-0.4,2.2,0l4.8,3.2v-1.6ZM20,24c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2ZM22,16c-1.2,0-2,0.8-2,2s0.8,2,2,2h4c1.2,0,2-0.8,2-2s-0.8-2-2-2h-4Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M36,18h0s0,0,0,0h0ZM12,21l-4.6 1.2c-0.8 0.2-1.4 1-1.4,2v15.8c0,1.2 0.8,2,2,2h4v-21ZM40.6,22.4l-4.6-1.2v21h4c1.2,0,2-0.8,2-2v-15.8c0-0.8-0.6-1.6-1.4-2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15,42v-20.2l-9,2.5v17.7h9ZM15,42h18M15,42V12M33,42v-20.2l9,2.5v17.7h-9ZM33,42V12.8M33,12.8v-6.8h9v6.8h-9ZM10.5,15l13.5-9,9,6M21.8,17.2h4.5M21.8,24h4.5"/>';
    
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

module.exports = SchoolFlag;
