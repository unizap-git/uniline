'use strict';

var React = require('react');

function MedicalBox(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M34,7H14v10h20V7Z" fill="__FILL_COLOR__"/>   <path d="M41,15H7c-2.2,0-4,1.8-4,4v20c0,2.2 1.8,4,4,4h34c2.2,0,4-1.8,4-4v-20c0-2.2-1.8-4-4-4ZM29,31h-3v3c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h3v-3c0-1.2 0.8-2,2-2s2,0.8,2,2v3h3c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 17H7C5.89543 17 5 17.8954 5 19L5.00003 39C5.00003 40.1046 5.89546 41 7.00002 41H41C42.1046 41 43 40.1046 43 39V19C43 17.8954 42.1046 17 41 17Z"/><path d="M34 7H14L14 17H34V7Z"/><path d="M19 29H29"/><path d="M24 24V34"/>';
    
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

module.exports = MedicalBox;
