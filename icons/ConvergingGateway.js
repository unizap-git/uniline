'use strict';

var React = require('react');

function ConvergingGateway(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.4,21.2L27,2.8c-1.6-1.6-4-1.6-5.6,0L3,21.2c-1.6 1.6-1.6,4,0,5.6l18.4,18.4c0.8 0.8 1.8 1.2,2.8 1.2s2-0.4,2.8-1.2l18.4-18.4c1.6-1.6 1.6-4,0-5.6ZM32.6,26h-3.6l2.6,2.6c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-2.6-2.6v3.6c0,1.2-0.8,2-2,2s-2-0.8-2-2v-3.6l-2.6,2.6c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l2.6-2.6h-3.6c-1.2,0-2-0.8-2-2s0.8-2,2-2h3.6l-2.6-2.6c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l2.6,2.6v-3.6c0-1.2 0.8-2,2-2s2,0.8,2,2v3.6l2.6-2.6c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-2.6,2.6h3.6c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M22.7992 4.20102L4.4144 22.5858C3.63336 23.3668 3.63335 24.6332 4.4144 25.4142L22.7992 43.799C23.5802 44.58 24.8466 44.58 25.6276 43.799L44.0124 25.4142C44.7934 24.6332 44.7934 23.3668 44.0124 22.5858L25.6276 4.20102C24.8466 3.41997 23.5802 3.41997 22.7992 4.20102Z"/><path d="M24.0428 15.5342V32.4778"/><path d="M15.5713 24.0059H32.5149"/><path d="M30.0336 18.0151L18.0527 29.9961"/><path d="M18.0527 18.0151L30.0337 29.996"/>';
    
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

module.exports = ConvergingGateway;
