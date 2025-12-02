'use strict';

var React = require('react');

function ChatAi(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M36,5.7c.3-.8,1.4-.8,1.8,0l.5,1.2c.8,2,2.3,3.5,4.3,4.4l1.4.6c.8.3.8,1.5,0,1.8l-1.4.6c-1.9.8-3.4,2.4-4.2,4.3l-.5,1.1c-.3.8-1.4.8-1.8,0l-.5-1.1c-.8-1.9-2.3-3.4-4.2-4.3l-1.4-.6c-.8-.3-.8-1.5,0-1.8l1.4-.6c1.9-.9,3.4-2.4,4.3-4.4l.5-1.2Z" fill="__FILL_COLOR__"/>   <path d="M36.9,23.1c-5.8,0-10.4-4.7-10.4-10.4s.2-2,.4-3H4.6c-.6,0-1.1.5-1.1,1.1v26.4c0,.6.5,1.1,1.1,1.1h12.4l3.8,5.2c.2.3.5.4.9.4h0c.4,0,.7-.2.9-.5l3.4-5.2h12.7c.6,0,1.1-.5,1.1-1.1v-14.5c-.9.3-1.9.4-2.9.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<polyline points="24.5 11.8 6.1 11.8 6.1 36.2 18 36.2 21.9 41.5 25.4 36.2 37.6 36.2 37.6 25"/>   <path d="M37,7.8h0M36,6.5c-.3,0-.7.2-.8.6l-.4,1.1c-.8,1.8-2.2,3.3-3.9,4.1l-1.3.6c-.7.3-.7,1.4,0,1.7l1.3.6c1.7.8,3.1,2.2,3.9,3.9l.4,1c.2.4.5.5.8.5s.7-.2.8-.5l.4-1c.8-1.8,2.2-3.2,3.9-3.9l1.3-.6c.7-.3.7-1.4,0-1.7l-1.3-.6c-1.8-.8-3.2-2.2-3.9-4.1l-.4-1.1c-.2-.4-.5-.6-.8-.6h0Z"/>';
    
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

module.exports = ChatAi;
