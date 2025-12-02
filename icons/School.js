'use strict';

var React = require('react');

function School(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,21l-4.6 1.2c-0.8 0.2-1.4 1-1.4,2v15.8c0,1.2 0.8,2,2,2h4v-21ZM36,21l4.6 1.2c0.8 0.2 1.4 1 1.4,2v15.8c0,1.2-0.8,2-2,2h-4v-21Z" fill="__FILL_COLOR__"/>   <path d="M25.2,6.4c-0.6-0.4-1.6-0.4-2.2,0l-12,8c-1 0.6-1.2 1.8-0.6,2.8 0.6 1 1.8 1.2,2.8 0.6l2.8-2v26.2h16V15.8l2.8,2s0,0,0,0c0.4,0,0.6 0.2 1 0.2 0.6,0,1.2-0.4 1.6-0.8 0.6-1 0.4-2.2-0.6-2.8,0,0-12-8-12-8ZM20,24c0-1.2 0.8-2,2-2h4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-4c-1.2,0-2-0.8-2-2ZM22,16c-1.2,0-2,0.8-2,2s0.8,2,2,2h4c1.2,0,2-0.8,2-2s-0.8-2-2-2h-4Z" fill="__FILL_COLOR__" fill-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M14.9,42.1v-20.4l-9.1,2.5v17.8h9.1ZM14.9,42.1h18.1M14.9,42.1V11.9M33.1,42.1v-20.4l9.1,2.5v17.8h-9.1ZM33.1,42.1V11.9M37.6,14.9l-13.6-9.1-13.6,9.1M21.7,17.2h4.5M21.7,24h4.5"/>';
    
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

module.exports = School;
