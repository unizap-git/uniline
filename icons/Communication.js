'use strict';

var React = require('react');

function Communication(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,38h-11v-8h14v-8h8v16h-5l-3,3-3-3Z" fill="none"/>   <path d="M36,4H4c-1.2,0-2,0.8-2,2v24c0,1.2 0.8,2,2,2h4.2l3.4,3.4c0.4 0.4 1 0.6 1.4 0.6s1,0,1.4-0.6l3.4-3.4h18.2c1.2,0,2-0.8,2-2V6c0-1.2-0.8-2-2-2ZM13,20h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM20,20h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1c1.2,0,2,0.8,2,2s-0.8,2-2,2ZM27,20h-1c-1.2,0-2-0.8-2-2s0.8-2,2-2h1c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M33 38H22V30H36V22H44V38H39L36 41L33 38Z"/><path d="M4 6H36V30H17L13 34L9 30H4V6Z"/><path d="M19 18H20"/><path d="M26 18H27"/><path d="M12 18H13"/>';
    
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

module.exports = Communication;
