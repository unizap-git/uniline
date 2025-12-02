'use strict';

var React = require('react');

function Blade(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,15h-1v-1c0-2.2-1.8-4-4-4H10c-2.2,0-4,1.8-4,4v1c-2.2,0-4,1.8-4,4v10c0,2.2 1.8,4,4,4v1c0,2.2 1.8,4,4,4h27c2.2,0,4-1.8,4-4v-1h1c2.2,0,4-1.8,4-4v-10c0-2.2-1.8-4-4-4ZM36,26h-2v3c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3h-2.6c-0.6 1.2-2,2-3.4,2s-2.8-0.8-3.4-2h-2.6v3c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2h2v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3h2.6c0.6-1.2,2-2,3.4-2s2.8 0.8,3.4,2h2.6v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3h2c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 14V17H6C4.89543 17 4 17.8954 4 19V29C4 30.1046 4.89543 31 6 31H8V34C8 35.1046 8.89543 36 10 36H37C38.1046 36 39 35.1046 39 34V31H42C43.1046 31 44 30.1046 44 29V19C44 17.8954 43.1046 17 42 17H39V14C39 12.8954 38.1046 12 37 12H10C8.89543 12 8 12.8954 8 14Z"/><path d="M12 24H36"/><circle cx="24" cy="24" r="4"/><path d="M32 29V19"/><path d="M16 29V19"/>';
    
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

module.exports = Blade;
