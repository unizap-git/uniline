'use strict';

var React = require('react');

function ExclusiveGateway(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.4,21.2L27,2.8c-1.6-1.6-4-1.6-5.6,0L3,21.2c-1.6 1.6-1.6,4,0,5.6l18.4,18.4c0.8 0.8 1.8 1.2,2.8 1.2s2-0.4,2.8-1.2l18.4-18.4c1.6-1.6 1.6-4,0-5.6ZM31.4,28.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-4.6-4.6-4.6,4.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l4.6-4.6-4.6-4.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l4.6,4.6,4.6-4.6c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8l-4.6,4.6,4.6,4.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M22.7992 4.20102L4.4144 22.5858C3.63336 23.3668 3.63335 24.6332 4.4144 25.4142L22.7992 43.799C23.5802 44.58 24.8466 44.58 25.6276 43.799L44.0124 25.4142C44.7934 24.6332 44.7934 23.3668 44.0124 22.5858L25.6276 4.20102C24.8466 3.41997 23.5802 3.41997 22.7992 4.20102Z"/><path d="M18.043 29.9871L30.0427 18.0249"/><path d="M18.0527 18.0156L30.0337 29.9965"/>';
    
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

module.exports = ExclusiveGateway;
