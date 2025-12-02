'use strict';

var React = require('react');

function Disk(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41,2h-7c1.2,0,2,0.8,2,2v18c0,1.2-0.8,2-2,2H15c-1.2,0-2-0.8-2-2V4c0-1.2 0.8-2,2-2H7c-2.8,0-5,2.2-5,5v34c0,2.8,2.2,5,5,5h34c2.8,0,5-2.2,5-5V7c0-2.8-2.2-5-5-5Z" fill="__FILL_COLOR__"/>   <path d="M29,17c-1.2,0-2-0.8-2-2v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M12,4h25" fill="none" stroke-miterlimit="2"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M41 4H7C5.34315 4 4 5.34315 4 7V41C4 42.6569 5.34315 44 7 44H41C42.6569 44 44 42.6569 44 41V7C44 5.34315 42.6569 4 41 4Z"/><path d="M34 4V22H15V4H34Z"/><path d="M29 11V15"/><path d="M11.9968 4H36.9984"/>';
    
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

module.exports = Disk;
