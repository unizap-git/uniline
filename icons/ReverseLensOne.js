'use strict';

var React = require('react');

function ReverseLensOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15,12l3-6h12l3,6H15Z" fill="none"/>   <path d="M41,10H7c-2.8,0-5,2.2-5,4.8v24.4c0,2.6,2.2,4.8,5,4.8h34c2.8,0,5-2.2,5-4.8V14.8c0-2.6-2.2-4.8-5-4.8ZM27.8,36.2c-1.2 0.4-2.4 0.8-3.8 0.8-2.2,0-4.4-0.8-6-2h0c0,1.2-0.8,2-2,2s-2-0.8-2-2v-8c0-1.2 0.8-2,2-2s2,0.8,2,2c0,3.4,2.6,6,6,6s1.6,0,2.2-0.4c1-0.4,2.2,0,2.6 1.2 0.4 1,0,2.2-1.2,2.6ZM34,27c0,1.2-0.8,2-2,2s-2-0.8-2-2c0-3.4-2.6-6-6-6s-1.6,0-2.2 0.4c-1 0.4-2.2,0-2.6-1.2-0.4-1,0-2.2 1.2-2.6 1.2-0.4,2.4-0.8,3.8-0.8,2.2,0,4.4 0.8,6,2h0c0-1.2 0.8-2,2-2s2,0.8,2,2v8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 12L18 6H30L33 12H15Z"/><path d="M41 12H7C5.34315 12 4 13.2536 4 14.8V39.2C4 40.7464 5.34315 42 7 42H41C42.6569 42 44 40.7464 44 39.2V14.8C44 13.2536 42.6569 12 41 12Z"/><path d="M32 19V27"/><path d="M16 27V35"/><path d="M16 27C16 31.4183 19.5817 35 24 35C25.0609 35 26.0736 34.7935 27 34.4185"/><path d="M32 27C32 22.5817 28.4183 19 24 19C22.9391 19 21.9264 19.2065 21 19.5815"/>';
    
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

module.exports = ReverseLensOne;
