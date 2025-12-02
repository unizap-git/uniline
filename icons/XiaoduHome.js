'use strict';

var React = require('react');

function XiaoduHome(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.2,18.4L25.2,4.4c-0.6-0.4-1.6-0.4-2.2,0L2.8,18.4c-0.6 0.4-0.8 1-0.8 1.6v22c0,1.2 0.8,2,2,2h40c1.2,0,2-0.8,2-2v-22c0-0.6-0.4-1.2-0.8-1.6ZM31,33.8c-0.8 0.8-2,0.8-2.8,0-0.6-0.6-1.2-1-2-1.2-1.4-0.6-3.2-0.6-4.6,0-0.8 0.4-1.4 0.8-2,1.4-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8 1-1,2-1.6,3.2-2.2,2.4-1,5.2-1,7.6,0,1.2 0.6,2.4 1.2,3.2,2.2 0.8 0.8 0.8,2,0,2.8ZM36.8,28c-0.8 0.8-2,0.8-2.8,0-1.4-1.4-2.8-2.4-4.6-3-3.4-1.4-7.2-1.4-10.8,0-1.8 0.8-3.2 1.8-4.6,3s-1 0.6-1.4 0.6-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8 1.6-1.6,3.6-3,5.8-4,4.4-1.8,9.4-1.8,13.8,0,2.2 1,4.2,2.2,5.8,4,0.8 0.8 0.8,2,0,2.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 20L24 6L44 20V42H4V20Z"/><path d="M12.6865 26.6863C14.1723 25.2006 15.9361 24.022 17.8773 23.2179C19.8185 22.4139 21.8991 22 24.0002 22C26.1014 22 28.182 22.4139 30.1232 23.2179C32.0644 24.022 33.8282 25.2006 35.314 26.6863"/><path d="M18.3428 32.3431C19.0856 31.6003 19.9676 31.011 20.9382 30.609C21.9088 30.2069 22.9491 30 23.9996 30C25.0502 30 26.0905 30.2069 27.0611 30.609C28.0317 31.011 28.9136 31.6003 29.6565 32.3431"/>';
    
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

module.exports = XiaoduHome;
