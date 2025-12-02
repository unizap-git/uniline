'use strict';

var React = require('react');

function Watch(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M35,31l-4,13h-14l-4-13" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M13,17l4-13h14l4,13" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M36.6,16c-2.8-4.4-7.6-7-12.6-7s-9.8,2.6-12.6,7c-1.6,2.4-2.4,5.2-2.4,8s0.8,5.6,2.4,8c2.8,4.4,7.6,7,12.6,7s9.8-2.6,12.6-7c1.6-2.4,2.4-5.2,2.4-8s-0.8-5.6-2.4-8ZM29.4,29.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-4-4c-0.4-0.4-0.6-0.8-0.6-1.4v-7c0-1.2 0.8-2,2-2s2,0.8,2,2v6.2l3.4,3.4c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M34.9562 31L30.9998 44H16.9998L13.0435 31"/><path d="M13.0435 17L16.9998 4H30.9998L34.9562 17"/><path d="M37 24C37 26.5773 36.25 28.9794 34.9564 31C32.6462 34.6083 28.6024 37 24 37C19.3976 37 15.3538 34.6083 13.0436 31C11.75 28.9794 11 26.5773 11 24C11 21.4227 11.75 19.0206 13.0436 17C15.3538 13.3917 19.3976 11 24 11C28.6024 11 32.6462 13.3917 34.9564 17C36.25 19.0206 37 21.4227 37 24Z"/><path d="M24 17V24L28 28"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = Watch;
