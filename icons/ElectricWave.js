'use strict';

var React = require('react');

function ElectricWave(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM37,27h-2l-2.4,3.2c-0.4 0.6-1 0.8-1.6 0.8-0.6,0-1.2-0.4-1.6-0.8l-1.8-2.8-3.6,9.4c-0.2 0.8-1 1.2-1.8 1.2s0,0-0.2,0c-1,0-1.6-0.8-1.8-1.8l-2-14-1.2,3.4c-0.2 0.8-1 1.4-1.8 1.4h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h1.6l3.6-9.6c0.4-0.8 1.2-1.4,2-1.4 1,0,1.6 0.8 1.8 1.8l2,14.2,2.2-5.8c0.2-0.6 1-1.2 1.6-1.2 0.8,0,1.4 0.2 1.8 0.8l2.4,3.6 1.4-1.8c0.4-0.6 1-0.8 1.6-0.8h3c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M12 25H15L19 14L22 36L27 23L31 29L34 25H37"/>';
    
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

module.exports = ElectricWave;
