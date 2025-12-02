'use strict';

var React = require('react');

function BytedanceMiniApp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM28.2,33.8l-1.4 1.4c-1.2 1.2-2.8 1.8-4.2 1.8s-3-0.6-4.2-1.8l-5.6-5.6c-1.2-1.2-1.8-2.6-1.8-4.2s0.6-3.2 1.8-4.2l1.4-1.4c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-1.4 1.4c-0.4 0.4-0.6 0.8-0.6 1.4s0.2 1 0.6 1.4l5.6,5.6c0.8 0.8,2,0.8,2.8,0l1.4-1.4c0.8-0.8,2-0.8,2.8,0,0.8 0.8 0.8,2,0,2.8ZM20.4,24.8l4.2-4.2c0.8-0.8,2-0.8,2.8,0s0.8,2,0,2.8l-4.2,4.2c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8ZM35.4,26.8l-1.4 1.4c-0.4 0.4-1 0.6-1.4 0.6s-1,0-1.4-0.6c-0.8-0.8-0.8-2,0-2.8l1.4-1.4c0.4-0.4 0.6-0.8 0.6-1.4s-0.2-1-0.6-1.4l-5.6-5.6c-0.8-0.8-2-0.8-2.8,0l-1.4 1.4c-0.8 0.8-2,0.8-2.8,0s-0.8-2,0-2.8l1.4-1.4c2.2-2.2,6.2-2.2,8.4,0l5.6,5.6c1.2 1.2 1.8,2.6 1.8,4.2s-0.6,3.2-1.8,4.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M26.1215 21.8789L21.8789 26.1215"/><path d="M32.4851 26.8285L33.8993 25.4143C35.4614 23.8522 35.4614 21.3195 33.8993 19.7574L28.2425 14.1005C26.6804 12.5384 24.1477 12.5384 22.5856 14.1005L21.1714 15.5148"/><path d="M26.8282 32.4853L25.414 33.8995C23.8519 35.4616 21.3193 35.4616 19.7572 33.8995L14.1003 28.2427C12.5382 26.6806 12.5382 24.1479 14.1003 22.5858L15.5145 21.1716"/>';
    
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

module.exports = BytedanceMiniApp;
