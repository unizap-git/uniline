'use strict';

var React = require('react');

function Info(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39.6,8.4c-4.2-4.2-9.6-6.4-15.6-6.4s-11.4,2.2-15.6,6.4c-4.2,4.2-6.4,9.6-6.4,15.6s2.2,11.4,6.4,15.6c4.2,4.2,9.6,6.4,15.6,6.4s11.4-2.2,15.6-6.4,6.4-9.6,6.4-15.6-2.2-11.4-6.4-15.6ZM24,11c1.4,0,2.4 1.2,2.4,2.4s-1.2,2.4-2.4,2.4-2.4-1.2-2.4-2.4 1.2-2.4,2.4-2.4ZM28,36h-7c-1.2,0-2-0.8-2-2s0.8-2,2-2h1.6v-10c-1.2,0-2-0.8-2-2s0.8-2,2-2h2c1.2,0,2,0.8,2,2v12h1.6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C29.5228 44 34.5228 41.7614 38.1421 38.1421C41.7614 34.5228 44 29.5228 44 24C44 18.4772 41.7614 13.4772 38.1421 9.85786C34.5228 6.23858 29.5228 4 24 4C18.4772 4 13.4772 6.23858 9.85786 9.85786C6.23858 13.4772 4 18.4772 4 24C4 29.5228 6.23858 34.5228 9.85786 38.1421C13.4772 41.7614 18.4772 44 24 44Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24 11C25.3807 11 26.5 12.1193 26.5 13.5C26.5 14.8807 25.3807 16 24 16C22.6193 16 21.5 14.8807 21.5 13.5C21.5 12.1193 22.6193 11 24 11Z"/><path d="M24.5 34V20H23.5H22.5"/><path d="M21 34H28"/>';
    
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

module.exports = Info;
