'use strict';

var React = require('react');

function RectangleTear(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M40,4h-13c0.6,0,1,0,1.4 0.6 0.8 0.8 0.8,2,0,2.8l-4.6,4.6,4.6,4.6c0.8 0.8 0.8,2,0,2.8l-4.6,4.6,4.6,4.6c0.8 0.8 0.8,2,0,2.8l-4.6,4.6,4.6,4.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6h13c2.2,0,4-1.8,4-4V8c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M19.6,37.4c-0.8-0.8-0.8-2,0-2.8l4.6-4.6-4.6-4.6c-0.8-0.8-0.8-2,0-2.8l4.6-4.6-4.6-4.6c-0.8-0.8-0.8-2,0-2.8l6-6c0.4-0.4 1-0.6 1.4-0.6H8c-2.2,0-4,1.8-4,4v32c0,2.2 1.8,4,4,4h19c-0.6,0-1,0-1.4-0.6l-6-6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M18,6h16" fill="none"/>   <path d="M34,44h-16c-1.2,0-2-0.8-2-2s0.8-2,2-2h16c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6 8V40C6 41.1046 6.89543 42 8 42H40C41.1046 42 42 41.1046 42 40V8C42 6.89543 41.1046 6 40 6H8C6.89543 6 6 6.89543 6 8Z"/><path d="M27 6L21 12L27 18L21 24L27 30L21 36L27 42"/><path d="M18 6H34"/><path d="M18 42H34"/>';
    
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

module.exports = RectangleTear;
