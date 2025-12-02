'use strict';

var React = require('react');

function LightMember(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M35,15l-16.6-7.4c-0.8-0.4-1.8,0-2.4 0.6l-4.6,6.6" fill="none" stroke-miterlimit="2"/>   <path d="M43,13H5c-1.6,0-3 1.4-3,3v24c0,1.6 1.4,3,3,3h38c1.6,0,3-1.4,3-3v-24c0-1.6-1.4-3-3-3ZM30.8,23.8l-4.8,10c-0.4 0.6-1 1.2-1.8 1.2h0c-0.8,0-1.4-0.4-1.8-1l-5.2-10c-0.6-1,0-2.2 0.8-2.6s2.2,0,2.6 0.8l3.2,6.4,3.2-6.4c0.4-1 1.6-1.4,2.6-1 1 0.4 1.4 1.6 1,2.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M35.0563 15.0002L18.4627 7.66508C17.5887 7.27875 16.5635 7.56461 16.0156 8.34745L11.3589 15.0002"/><path d="M43 15H5C4.44772 15 4 15.4477 4 16V40C4 40.5523 4.44772 41 5 41H43C43.5523 41 44 40.5523 44 40V16C44 15.4477 43.5523 15 43 15Z"/><path d="M19 23L24.1026 33L29 23"/>';
    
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

module.exports = LightMember;
