'use strict';

var React = require('react');

function DeleteThemes(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M41.4,13.6c-0.4-0.4-1-0.6-1.4-0.6H8c-0.6,0-1.2 0.2-1.4 0.6-0.4 0.4-0.6 1-0.6 1.6l3,29c0,1 1 1.8,2,1.8h26c1,0,1.8-0.8,2-1.8l3-29c0-0.6,0-1.2-0.6-1.6ZM22,35c0,1.2-0.8,2-2,2s-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10ZM30,35c0,1.2-0.8,2-2,2s-2-0.8-2-2v-10c0-1.2 0.8-2,2-2s2,0.8,2,2v10Z" fill="__FILL_COLOR__"/>   <path d="M12,15L28.4,3l7.6,12" fill="none"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M8 15H40L37 44H11L8 15Z"/><path d="M20.002 25.0024V35.0026"/><path d="M28.0024 24.9995V34.9972"/><path d="M12 14.9999L28.3242 3L36 15"/>';
    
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

module.exports = DeleteThemes;
