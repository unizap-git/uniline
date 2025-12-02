'use strict';

var React = require('react');

function WineBottle(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M18.00008 8c0-2.20914 1.79086-4 3.99992-4h4c2.2092 0 4 1.79086 4 4v6H18.00008V8Zm0 10v0.83848c-1.75572 1.13168-2.82478 2.56132-3.39736 4.27912-0.60398 1.8118-0.6033 3.8456-0.60268 5.7046L14.00008 40c0 2.2094 1.79098 4 4 4H30c2.2092 0 4-1.7908 4-4v-2h-9.9998c-1.1046 0-2-0.8954-2-2v-10c0-1.1046 0.8954-2 2-2h9.6426c-0.068-0.2988-0.149-0.5934-0.2454-0.8824-0.5726-1.7178-1.6416-3.14744-3.3974-4.27912V18H18.00008Z"/>   <path fill="__FILL_COLOR__" d="M34 28h-7.9998v6H34v-6Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M20,15.9h8.1M22,5.9c-1.1,0-2,.9-2,2v12.1c-4,2-4,5-4,9.1v11.1c0,1.1.9,2,2,2h12.1c1.1,0,2-.9,2-2v-11.1c0-4,0-7.1-4-9.1V7.9c0-1.1-.9-2-2-2h-4ZM32.1,26h-8.1v10.1h8.1v-10.1Z"/>';
    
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

module.exports = WineBottle;
