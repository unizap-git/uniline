'use strict';

var React = require('react');

function SchoolExclamation(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,21l-4.6 1.2c-0.8 0.2-1.4 1-1.4,2v15.8c0,1.2 0.8,2,2,2h4v-21Z" fill="__FILL_COLOR__"/>   <path d="M25.2,6.4c-0.6-0.4-1.6-0.4-2.2,0l-12,8c-1 0.6-1.2 1.8-0.6,2.8 0.6 1 1.8 1.2,2.8 0.6l2.8-2v26.2h16V15.8l2.8,2s0,0,0,0c0.4,0,0.6 0.2 1 0.2 0.6,0,1.2-0.4 1.6-0.8 0.6-1 0.4-2.2-0.6-2.8,0,0-12-8-12-8ZM20,24c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2ZM22,16c-1.2,0-2,0.8-2,2s0.8,2,2,2h4c1.2,0,2-0.8,2-2s-0.8-2-2-2h-4ZM38,40c0-1.2 0.8-2,2-2h0c1.2,0,2,0.8,2,2s-0.8,2-2,2h0c-1.2,0-2-0.8-2-2ZM40,24c1.2,0,2,0.8,2,2v8c0,1.2-0.8,2-2,2s-2-0.8-2-2v-8c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15.1,42v-20.3l-9,2.5v17.7h9ZM15.1,42h18M15.1,42V12M33.1,42v-20.3l3.4,1M33.1,42h2.3M33.1,42V12M37.6,15l-13.5-9-13.5,9M21.8,17.2h4.5M21.8,24h4.5M42.1,42h0M42.1,35.3v-9"/>';
    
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

module.exports = SchoolExclamation;
