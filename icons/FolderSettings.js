'use strict';

var React = require('react');

function FolderSettings(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,10h-16l-4.4-5.2c-0.4-0.4-1-0.8-1.6-0.8H7c-2.2,0-4,1.8-4,4v32c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4V14c0-2.2-1.8-4-4-4ZM31,30h-1.4c0,0,0,0.4-0.2 0.6l1.2 1.2c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-1.2-1.2c0,0-0.4,0-0.6 0.2v1.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1.4c-0.2,0-0.4,0-0.6-0.2l-1.2 1.2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l1.2-1.2c0,0,0-0.4,0-0.4h-1.4c-1.2,0-2-0.8-2-2s0.8-2,2-2h1.4c0,0,0-0.4 0.2-0.6l-1-1c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l1 1c0,0,0.4,0,0.6-0.2v-1.4c0-1.2 0.8-2,2-2s2,0.8,2,2v1.4c0,0,0.4,0,0.4,0l1-1c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-1 1c0,0.2 0.2 0.4 0.2 0.6h1.4c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M5 8C5 6.89543 5.89543 6 7 6H19L24 12H41C42.1046 12 43 12.8954 43 14V40C43 41.1046 42.1046 42 41 42H7C5.89543 42 5 41.1046 5 40V8Z"/><circle cx="24" cy="28" r="4"/><path d="M24 21V24"/><path d="M24 32V35"/><path d="M28.8281 23L26.7068 25.1213"/><path d="M20.8281 31L18.7068 33.1213"/><path d="M19 23L21.1213 25.1213"/><path d="M27 31L29.1213 33.1213"/><path d="M17 28H18.5H20"/><path d="M28 28H29.5H31"/>';
    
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

module.exports = FolderSettings;
