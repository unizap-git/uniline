'use strict';

var React = require('react');

function Microscope(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36,11l0.8 0.8c0.8 0.8,2,0.8,2.8,0,0.8-0.8 0.8-2,0-2.8l-4.4-4.4c-0.8-0.8-2-0.8-2.8,0-0.8 0.8-0.8,2,0,2.8l0.8 0.8-1.4 1.4-0.8-0.8c-0.8-0.8-2-0.8-2.8,0l-8.6,8.6c-0.8 0.8-0.8,2,0,2.8l0.6 0.6-1.6 1.6c-0.8 0.8-0.8,2,0,2.8 0.8 0.8,2,0.8,2.8,0l1.6-1.6 0.8 0.8c0.8 0.8,2,0.8,2.8,0l4.2-4.2c0.8 1.4 1.4,3 1.4,4.6,0,4.8-4,8.8-8.8,8.8s-4-0.8-5.6-2h4.2c1.2,0,2-0.8,2-2s-0.8-2-2-2h-12c-1.2,0-2,0.8-2,2s0.8,2,2,2h2.6c1.4,2,3.2,3.8,5.4,4.8v3.2h-8c-1.2,0-2,0.8-2,2s0.8,2,2,2h28c1.2,0,2-0.8,2-2s-0.8-2-2-2h-8v-4c3.6-2.2,6-6.4,6-10.8s-0.8-5.4-2.4-7.6l1.6-1.6c0.8-0.8 0.8-2,0-2.8l-0.8-0.8s1.4-1.4 1.4-1.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10.4,42.3h28.4M32,17.9c1.7,1.9,2.7,4.5,2.7,7.3,0,6.1-4.9,11-10.9,11s-7.6-2.2-9.4-5.5M10.4,30.1h12.2M23.5,21.1l-2.9,2.9M32.4,12.3l4.4-4.4M34.5,5.7l4.4,4.4M20.6,36.2v6.1M28.7,36.2v6.1M30.2,10.1l-8.7,8.7,4.4,4.4,8.7-8.7-4.4-4.4Z"/>';
    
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

module.exports = Microscope;
