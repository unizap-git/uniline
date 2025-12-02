'use strict';

var React = require('react');

function Trademark(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM20,21h-2v8c0,1.2-0.8,2-2,2s-2-0.8-2-2v-8h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h8c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM38,29c0,1.2-0.8,2-2,2s-2-0.8-2-2v-4.4l-1.4 1.8c-0.8 1-2.4 1-3,0l-1.4-1.8v4.4c0,1.2-0.8,2-2,2s-2-0.8-2-2v-10c0-0.8 0.6-1.6 1.4-1.8 0.8-0.2 1.6,0,2.2 0.6l3.4,4.2,3.4-4.2c0.6-0.6 1.4-0.8,2.2-0.6 0.8 0.2 1.4 1 1.4 1.8v10Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="20"/><path d="M12 19H16L20 19"/><path d="M16 19L16 29"/><path d="M26 29V19L31 25L36 19V29"/>';
    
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

module.exports = Trademark;
