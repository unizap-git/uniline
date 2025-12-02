'use strict';

var React = require('react');

function CodeBranch(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M16,6c-3.4,0-6,2.6-6,6,0,2.6 1.6,4.8,4,5.6v12.6c-3.2 1.2-4.8,4.6-3.6,7.6 1.2,3.2,4.6,4.8,7.6,3.6s4.8-4.6,3.6-7.6c-0.6-1.8-2-3-3.6-3.6v-0.4c0-2.2 1.8-4,4-4h2c4.8,0,9-3.6,9.8-8.2,3.2-1,4.8-4.4,3.8-7.6-0.8-2.4-3.2-4.2-5.6-4.2-3.4,0-6,2.6-6,6,0,2.4 1.6,4.6,3.8,5.6-0.8,2.6-3,4.4-5.8,4.4h-2c-1.4,0-2.8 0.4-4,1v-5.4c3.2-1.2,4.8-4.6,3.6-7.6-0.8-2.4-3.2-4-5.6-4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15,15v18M15,15c2.5,0,4.5-2,4.5-4.5s-2-4.5-4.5-4.5-4.5,2-4.5,4.5,2,4.5,4.5,4.5ZM15,33c-2.5,0-4.5,2-4.5,4.5s2,4.5,4.5,4.5,4.5-2,4.5-4.5-2-4.5-4.5-4.5ZM33,15c2.5,0,4.5-2,4.5-4.5s-2-4.5-4.5-4.5-4.5,2-4.5,4.5,2,4.5,4.5,4.5ZM33,15c0,5-4,9-9,9h-2.2c-3.7,0-6.8,3-6.8,6.8"/>';
    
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

module.exports = CodeBranch;
