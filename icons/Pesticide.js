'use strict';

var React = require('react');

function Pesticide(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M33,13.6H15c-1.2,0-2-0.8-2-2s0.8-2,2-2h18c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <g>     <path d="M40.4,16l-5.4-5.6v-6.6c0-1.2-0.8-2-2-2H15c-1.2,0-2,0.8-2,2v6.6l-5.4,5.6c-0.4 0.4-0.6 0.8-0.6 1.4v5.6c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v12c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v7c0,2.2 1.8,4,4,4h26c2.2,0,4-1.8,4-4v-24.6c0-0.6-0.2-1-0.6-1.4ZM33,35c0,1.2-0.8,2-2,2s-2-0.8-2-2v-1c0-1.2 0.8-2,2-2s2,0.8,2,2v1ZM33,29c0,1.2-0.8,2-2,2s-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6Z" fill="__FILL_COLOR__"/>     <path d="M9,33h6v-8h-6c-1.2,0-2-0.8-2-2v12c0-1.2 0.8-2,2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M9,40c-1.2,0-2-0.8-2-2v-18c0-1.2 0.8-2,2-2s2,0.8,2,2v18c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M15 11.3684V4H24H33V11.3684L39 17.4868V19.5263V27.6842V42C39 43.1046 38.1046 44 37 44H11C9.89543 44 9 43.1046 9 42V27.6842V19.5263V17.4868L15 11.3684Z"/><path d="M9 23H17V35H9"/><path d="M15 11.5H33"/><path d="M31 23V29"/><path d="M31 34V35"/><path d="M9 38V20"/>';
    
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

module.exports = Pesticide;
