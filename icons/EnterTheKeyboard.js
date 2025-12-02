'use strict';

var React = require('react');

function EnterTheKeyboard(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M42,5H6c-2.2,0-4,1.8-4,4v28c0,2.2 1.8,4,4,4h36c2.2,0,4-1.8,4-4V9c0-2.2-1.8-4-4-4ZM21,17h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM12,17h2c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM36,30H12c-1.2,0-2-0.8-2-2s0.8-2,2-2h24c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM36,21h-7c-1.2,0-2-0.8-2-2s0.8-2,2-2h7c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42 7H6C4.89543 7 4 7.89543 4 9V37C4 38.1046 4.89543 39 6 39H42C43.1046 39 44 38.1046 44 37V9C44 7.89543 43.1046 7 42 7Z"/><path d="M12 19H14"/><path d="M21 19H23"/><path d="M29 19H36"/><path d="M12 28H36"/>';
    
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

module.exports = EnterTheKeyboard;
