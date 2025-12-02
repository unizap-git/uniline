'use strict';

var React = require('react');

function Consignment(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<g>     <path d="M14,32V12c0-1.2 0.8-2,2-2h-6c-2.2,0-4,1.8-4,4v16c0,2.2 1.8,4,4,4h6c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>     <path d="M38,10h-6c1.2,0,2,0.8,2,2v20c0,1.2-0.8,2-2,2h6c2.2,0,4-1.8,4-4V14c0-2.2-1.8-4-4-4Z" fill="__FILL_COLOR__"/>     <path d="M30,32V12c0-1.2 0.8-2,2-2h-16c1.2,0,2,0.8,2,2v20c0,1.2-0.8,2-2,2h16c-1.2,0-2-0.8-2-2Z" fill="__FILL_COLOR__"/>   </g>   <path d="M28,12h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M12,12h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M12,32h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M28,32h8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M4,38h40" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M18,38v2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M12,38v2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M6,38v2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M24,38v2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M30,38v2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M36,38v2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M42,38v2" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M30,12v-6h-12v6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M8 14C8 12.8954 8.89543 12 10 12H38C39.1046 12 40 12.8954 40 14V30C40 31.1046 39.1046 32 38 32H10C8.89543 32 8 31.1046 8 30V14Z"/><path d="M16 12V32"/><path d="M32 12V32"/><path d="M28 12L36 12"/><path d="M12 12L20 12"/><path d="M12 32L20 32"/><path d="M28 32L36 32"/><path d="M4 38L44 38"/><path d="M18 38V40"/><path d="M12 38V40"/><path d="M6 38V40"/><path d="M24 38V40"/><path d="M30 38V40"/><path d="M36 38V40"/><path d="M42 38V40"/><path d="M30 12V6H18V12"/>';
    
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

module.exports = Consignment;
