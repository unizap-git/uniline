'use strict';

var React = require('react');

function MartiniGlassCitrus(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M8.00006 14h16.05494c0.4974-4.49996 4.3124-8 8.945-8C37.9706 6 42 10.02944 42 15S37.9706 24 33 24c-1.7602 0-3.404-0.5066-4.7912-1.3804L22 28.8284V38h4c1.1046 0 2 0.8954 2 2s-0.8954 2-2 2H13.99998c-1.10456 0-2-0.8954-2-2s0.89544-2 2-2h4.00008v-9.1716L6.58584 17.41422c-0.572-0.572-0.7431-1.43224-0.43354-2.17958C6.46186 14.48728 7.19114 14 8.00006 14ZM32 14h-3.9c0.4632-2.28224 2.481-4 4.9-4C35.7614 10 38 12.23858 38 15S35.7614 20 33 20c-0.6456 0-1.2616-0.12172-1.8276-0.34396l2.2418-2.24182c0.572-0.572 0.7432-1.43224 0.4336-2.17958C33.5382 14.48728 32.809 14 32 14Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M19.5,28.5l13.6-13.6H5.8l13.6,13.6ZM19.5,28.5v13.6M12.6,42.2h13.6M26.4,14.9c0-.4,0-.8,0-1.1,0-4.4,3.6-8,8-8s8,3.6,8,8-3.6,8-8,8-4.1-.9-5.6-2.3"/>';
    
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

module.exports = MartiniGlassCitrus;
