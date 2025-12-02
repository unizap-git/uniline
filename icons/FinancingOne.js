'use strict';

var React = require('react');

function FinancingOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,16c7.2,0,13-2.6,13-6s-5.8-6-13-6-13,2.6-13,6,5.8,6,13,6Z" fill="none"/>   <path d="M44.6,31.8c-2.8-7.8-6.2-14-10-18.6-0.6-0.6-1.4-0.8-2.2-0.6-3.8 1.4-8.2 1.4-8.2 1.4s-4.6,0-8.2-1.4c-0.8-0.4-1.6,0-2.2 0.6-4,4.6-7.4,11-10.2,18.6-1.2,3.2-0.6,6.8 1.2,9.4,2,3,5.6,4.8,9.4,4.8h20c3.8,0,7.4-1.8,9.4-4.8,2-2.8,2.4-6.2 1.2-9.6ZM28.8,26.8h1.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-1.4c-0.8,3-3.2,5.4-6.4,6l3,3c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-6.2-6.2c-0.6-0.6-0.8-1.4-0.4-2.2s1-1.2 1.8-1.2h3c1.6,0,3-0.8,3.6-2.2h-6.8c-1.2,0-2-0.8-2-2s0.8-2,2-2h6.8c-0.8-1.2-2-2.2-3.6-2.2h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h12.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2.2c0.4 0.6 0.6 1.4 0.8,2.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15.8,15.3c3.7,1.5,8.2,1.5,8.2,1.5,0,0,4.4,0,8.2-1.5,4.1,4.8,6.9,11.1,8.8,16.3,1.9,5.4-2.3,10.5-8,10.5H15c-5.7,0-9.9-5.1-8-10.5,1.9-5.3,4.7-11.6,8.9-16.4Z"/>   <path d="M24,16.7c6.5,0,11.8-2.4,11.8-5.4s-5.3-5.4-11.8-5.4-11.8,2.4-11.8,5.4,5.3,5.4,11.8,5.4Z"/>   <path d="M29.4,22.5h-9.8M29.4,27.4h-9.8M24.5,37.1l-4.8-4.8h2.3c2.7,0,4.8-2.2,4.8-4.8s-2.2-4.8-4.8-4.8"/>';
    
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

module.exports = FinancingOne;
