'use strict';

var React = require('react');

function Liqueur(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<line x1="23" y1="32" x2="23" y2="42" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <line x1="17" y1="44" x2="29" y2="44" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <g>     <path d="M30,25h-14c-0.4,0-1,0-1.2-0.4l6.8,7.8c0.4 0.4 1 0.6 1.6 0.6s1.2-0.2 1.6-0.6l6.8-7.8c-0.4 0.2-0.8 0.4-1.2 0.4Z" fill="__FILL_COLOR__"/>     <path d="M40.4,12.2c-0.4-0.8-1-1.2-1.8-1.2H7.4c-0.8,0-1.4 0.4-1.8 1.2s-0.2 1.6 0.4,2.2l8.4,9.8c-0.2-0.4-0.4-0.6-0.4-1,0-1.2 0.8-2,2-2h14c1.2,0,2,0.8,2,2s0,0.8-0.4 1l8.4-9.8c0.6-0.6 0.6-1.4 0.4-2.2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M35,18h3c3.4,0,6-2.6,6-6s-2.6-6-6-6-6,2.6-6,6,0,0.6,0,1" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M19.6,29c-0.6,0-1.2-0.2-1.6-0.6l-8.6-9.8c-0.8-0.8-0.6-2,0.2-2.8 0.8-0.8,2-0.6,2.8 0.2l8.6,9.8c0.8 0.8 0.6,2-0.2,2.8-0.4 0.4-0.8 0.4-1.4 0.4Z" fill="__FILL_COLOR__"/>   <path d="M35,17.2l-8.8,10.2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M22.9994 31L7.41097 13L38.5879 13L22.9994 31Z"/><line x1="23" y1="32" x2="23" y2="42"/><line x1="17" y1="44" x2="29" y2="44"/><line x1="16" y1="23" x2="30" y2="23"/><path d="M35 18H38C41.3137 18 44 15.3137 44 12C44 8.68629 41.3137 6 38 6C34.6863 6 32 8.68629 32 12C32 12.3407 32.0284 12.6748 32.083 13"/><path d="M10.9993 17.1436L19.5352 27"/><path d="M35 17.1435L26.2105 27.2927"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Liqueur;
