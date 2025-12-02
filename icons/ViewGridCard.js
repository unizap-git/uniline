'use strict';

var React = require('react');

function ViewGridCard(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39,4H9c-2.8,0-5,2.2-5,5v30c0,2.8,2.2,5,5,5h30c2.8,0,5-2.2,5-5V9c0-2.8-2.2-5-5-5ZM23,35c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v8ZM23,21c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v8ZM37,35c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v8ZM37,21c0,1.2-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2v-8c0-1.2 0.8-2,2-2h8c1.2,0,2,0.8,2,2v8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="6" y="6" width="36" height="36" rx="3"/><rect x="13" y="13" width="8" height="8"/><rect x="27" y="13" width="8" height="8"/><rect x="13" y="27" width="8" height="8"/><rect x="27" y="27" width="8" height="8"/>';
    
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

module.exports = ViewGridCard;
