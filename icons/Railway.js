'use strict';

var React = require('react');

function Railway(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M34,2H14c-2.2,0-4,1.8-4,4v14c0-1.2 0.8-2,2-2h24c1.2,0,2,0.8,2,2V6c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M36,22H12c-1.2,0-2-0.8-2-2v10c0,2.2 1.8,4,4,4h20c2.2,0,4-1.8,4-4v-10c0,1.2-0.8,2-2,2ZM18,28c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2ZM30,28c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M21,38h6" fill="none"/>   <path d="M18,44h12" fill="none"/>   <path d="M17,32l-6,12" fill="none" stroke-miterlimit="2"/>   <path d="M31,32l6,12" fill="none" stroke-miterlimit="2"/>   <path d="M36,27c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M12,27c-1.2,0-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12 6C12 4.89543 12.8954 4 14 4H34C35.1046 4 36 4.89543 36 6V30C36 31.1046 35.1046 32 34 32H14C12.8954 32 12 31.1046 12 30V6Z"/><circle cx="18" cy="26" r="2"/><circle cx="30" cy="26" r="2"/><path d="M12 20L36 20"/><path d="M21 38H27"/><path d="M18 44H30"/><path d="M17 32L11 44"/><path d="M31 32L37 44"/><path d="M36 15V25"/><path d="M12 15V25"/>';
    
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

module.exports = Railway;
