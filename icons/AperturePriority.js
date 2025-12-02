'use strict';

var React = require('react');

function AperturePriority(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M15,12l3-6h12l3,6H15Z" fill="none"/>   <g>     <polygon points="22.2 28 25.8 28 24 24.4 22.2 28" fill="__FILL_COLOR__"/>     <path d="M41,10H7c-2.8,0-5,2.2-5,4.8v24.4c0,2.6,2.2,4.8,5,4.8h34c2.8,0,5-2.2,5-4.8V14.8c0-2.6-2.2-4.8-5-4.8ZM31.8,35.8c-0.2,0-0.6 0.2-0.8 0.2-0.8,0-1.4-0.4-1.8-1.2l-1.4-2.8h-7.6l-1.4,2.8c-0.4 1-1.6 1.4-2.6 0.8-1-0.4-1.4-1.6-0.8-2.6l7-14c0.6-1.4,3-1.4,3.6,0l7,14c0.4 1,0,2.2-0.8,2.6Z" fill="__FILL_COLOR__"/>   </g>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M15 12L18 6H30L33 12H15Z"/><path d="M41 12H7C5.34315 12 4 13.2536 4 14.8V39.2C4 40.7464 5.34315 42 7 42H41C42.6569 42 44 40.7464 44 39.2V14.8C44 13.2536 42.6569 12 41 12Z"/><path d="M17 34L24 20L31 34" stroke-miterlimit="10"/><path d="M19 30.0383H29" stroke-miterlimit="10"/>';
    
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

module.exports = AperturePriority;
