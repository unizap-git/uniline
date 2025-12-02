'use strict';

var React = require('react');

function DeathStar(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43,33h-12c-1.2,0-2-0.8-2-2s0.8-2,2-2h12c1,0,1.8 0.8,2,1.8 0.6-1.8 0.8-3.6 1-5.4,0,1-1 1.6-2,1.6H5c-1.2,0-2-0.8-2-2s0.8-2,2-2h39c1,0,1.8 0.8,2,1.8,0-0.2,0-0.6,0-0.8,0-12.2-9.8-22-22-22S2,11.8,2,24s9.8,22,22,22,17-5.6,20.2-13.6c-0.4 0.4-0.8 0.6-1.2 0.6ZM34,15h8c1.2,0,2,0.8,2,2s-0.8,2-2,2h-8c-1.2,0-2-0.8-2-2s0.8-2,2-2ZM19,9c3.4,0,6,2.6,6,6s-2.6,6-6,6-6-2.6-6-6,2.6-6,6-6ZM39,39h-14c-1.2,0-2-0.8-2-2s0.8-2,2-2h14c1.2,0,2,0.8,2,2s-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M40,12c2.6,3.4,4,7.4,4,12,0,7.8-4.4,14.6-11,17.8" fill="none" stroke-miterlimit="2"/>   <path d="M2.6,29.4c-0.4-1.8-0.6-3.6-0.6-5.4s0-3 0.4-4.4l4,0.8c-0.2 1.2-0.4,2.4-0.4,3.6s0,3 0.6,4.6l-3.8 1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<circle cx="24" cy="24" r="20"/><path d="M5 25H44"/><circle cx="19" cy="15" r="4"/><path d="M31 31H43"/><path d="M34 17L42 17"/><path d="M25 37H39"/><path d="M40 11.998C42.5116 15.341 44 19.4967 44 24C44 31.8085 39.5252 38.5718 33 41.8654"/><path d="M4.40007 20C4.13772 21.2924 4 22.6301 4 24C4 25.7265 4.21876 27.4019 4.63009 29"/>';
    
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

module.exports = DeathStar;
