'use strict';

var React = require('react');

function Terminal(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,6H6c-2.2,0-4,1.8-4,4v28c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V10c0-2.2-1.8-4-4-4ZM13.4,31.6c-0.4 0.4-0.8 0.4-1.4 0.4s-1.2-0.2-1.6-0.6c-0.8-0.8-0.6-2,0.2-2.8l5.2-4.4-5.2-4.4c-0.8-0.8-1-2-0.2-2.8 0.8-0.8,2-1,2.8-0.2l7,6c0.4 0.4 0.6 1 0.6 1.6s-0.2 1.2-0.6 1.6l-7,6ZM36,34h-13c-1.2,0-2-0.8-2-2s0.8-2,2-2h13c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="4" y="8" width="40" height="32" rx="2"/><path d="M12 18L19 24L12 30"/><path d="M23 32H36"/>';
    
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

module.exports = Terminal;
