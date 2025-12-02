'use strict';

var React = require('react');

function PayCode(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M44,2H4c-1.2,0-2,0.8-2,2v40c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2V4c0-1.2-0.8-2-2-2ZM14,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-16c0-1.2 0.8-2,2-2s2,0.8,2,2v16ZM22,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-16c0-1.2 0.8-2,2-2s2,0.8,2,2v16ZM30,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-16c0-1.2 0.8-2,2-2s2,0.8,2,2v16ZM38,32c0,1.2-0.8,2-2,2s-2-0.8-2-2v-16c0-1.2 0.8-2,2-2s2,0.8,2,2v16Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M44 4H4V44H44V4Z"/><path d="M12 16V32"/><path d="M20 16V32"/><path d="M28 16V32"/><path d="M36 16V32"/>';
    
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

module.exports = PayCode;
