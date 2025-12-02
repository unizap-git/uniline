'use strict';

var React = require('react');

function Visa(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M39.8,8.8H8.2c-2.2,0-4,1.8-4,4v23.8c0,2.2 1.8,4,4,4h31.8c2.2,0,4-1.8,4-4V12.8c0-2.2-1.8-4-4-4h-0.2ZM15,28.8l-1.8-6.6c0-0.4,0-0.6-0.6-0.8h0c-0.6-0.4-1.4-0.6-2-0.6h0c0-0.2,3.6-0.2,3.6-0.2 0.4,0,1 0.4 1 0.8h0l1,4.8,2.2-5.6h2.2l-3.4,8.2s-2.2,0-2.2,0ZM20,28.8l1.8-8.2h2.2l-1.8,8.2h-2.2ZM26,28.8h0c-0.8,0-1.6,0-2.4-0.4l0.4-1.8h0c0.6 0.4 1.4 0.6,2.2 0.6s0,0,0,0c0.6,0,1.2-0.2 1.2-0.8s-0.2-0.6-1.2-1c-0.8-0.4-1.8-1-1.8-2.2s1.6-2.8,3.6-2.8h0c0.8,0,1.4,0,2,0.4l-0.4 1.8h0c-0.6-0.2-1.2-0.4-1.8-0.4s-0.2,0-0.4,0c-0.6,0-1 0.4-1 0.6,0,1,3 1,3,3.2h0c0,1.8-1.4,2.8-3.8,2.8h0.4ZM35.2,28.8v-1.2h-3l-0.4 1.2h-2.2l3.2-7.6h0c0-0.4 0.4-0.6 1-0.6h1.8l1.8,8.2h-2.2Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <polygon points="32.8 25.8 34.6 25.8 34 22.8 32.8 25.8" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<rect x="5.7" y="9.6" width="36.7" height="29.5" rx="3.7" ry="3.7" stroke-miterlimit="10"/>   <path d="M29.6,20.7" stroke-miterlimit="10"/>   <path d="M34.6,27.6v-1.1h-3.5l-.4,1.1h-.7l2.6-6.3c0-.2.4-.2.4-.2h.2l-1.9,4.8h3.2l-.9-4.8h.6l1.5,6.5h-.9ZM26,27.6c-.6,0-1.1,0-1.5-.2v-.4c.7.2,1.1.2,1.7.2.9,0,1.7-.6,1.7-1.3s-.6-.9-1.5-1.5c-.7-.4-1.3-.7-1.3-1.5,0-1.3,1.1-2,2.8-2s.9,0,1.1.2v.6h-1.7c-1.1,0-1.5.7-1.5,1.1,0,.6.6.9,1.1,1.3.9.6,1.7.9,1.7,1.7,0,1.3-.9,2-2.6,2v-.2ZM20.8,27.4l1.5-6.5h.9l-1.5,6.5h-.9ZM16.8,27.4l2.6-6.5h.7l-2.8,6.5h-.7.2ZM16.2,27.4l-1.5-5.7c0-.4,0-.6-.4-.7h.7s.4,0,.4.2l1.3,6.3h-.6Z" stroke-miterlimit="10"/>';
    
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

module.exports = Visa;
