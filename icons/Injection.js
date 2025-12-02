'use strict';

var React = require('react');

function Injection(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M38.2,22.2l-19,19-12.8-12.8L25.4,9.6l12.8,12.8Z" fill="none" stroke="__STROKE_COLOR__" stroke-linejoin="round" stroke-width="4"/>   <path d="M22,6l19.8,19.8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M25.4,9.6L6.4,28.6l12.8,12.8,19-19-12.8-12.8ZM20.4,34.2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6l-4.2-4.2c-0.8-0.8-0.8-2,0-2.8s2-0.8,2.8,0l4.2,4.2c0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>   <path d="M6.4,41.4l6.4-6.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M31.8,15.8l3.6-3.6" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M38.1684 22.262L19.0766 41.3539L6.34863 28.626L25.4405 9.53409"/><path d="M38.1684 22.262L19.0766 41.3539L6.34863 28.626L25.4405 9.53409"/><path d="M21.9053 5.99854L41.7043 25.7975"/><path d="M14.834 28.626L19.0766 32.8686"/><path d="M6.34961 41.353L12.7128 34.9898"/><path d="M31.8047 15.8979L35.3394 12.3632"/>';
    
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

module.exports = Injection;
