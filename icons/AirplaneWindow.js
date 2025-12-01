'use strict';

var React = require('react');

function AirplaneWindow(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M5,7.5h14c.5,0,.9.4,1,.8-.3-4.1-3.8-7.3-8-7.3s-7.6,3.2-8,7.3c0-.5.5-.8,1-.8ZM11,4.5h2c.6,0,1,.4,1,1s-.4,1-1,1h-2c-.6,0-1-.4-1-1s.4-1,1-1Z" fill="__FILL_COLOR__"/>     <path d="M19,9.5H5c-.5,0-.9-.4-1-.9,0,.1,0,.3,0,.4v6c0,2.1.8,3.9,2.1,5.4,0-.1,0-.2,0-.4,0-.6.4-1,1-1s.8,0,.8-.8.2-.7.5-.9.7-.2,1,0c.4.3,1,.2,1.4,0,.2-.1.3-.2.3-.3,0-.5,0-.8-2-.8s-.6-.2-.8-.4c-.2-.3-.2-.6-.1-.9,0,0,0-.3-.3-.7-.3-.2-1.6-.3-2.7-.2-.5,0-1-.3-1.1-.9,0-.5.3-1,.9-1.1.7,0,3.3-.3,4.3.8.5.5.7,1,.8,1.4,1.3.1,3,.6,3,2.8s-.5,1.6-1.4,2.1c-.6.3-1.4.5-2.1.4-.4,1-1.2,1.5-2.5,1.5s-.2,0-.4,0c1.4,1.3,3.3,2.1,5.4,2.1,3.9,0,7.1-2.8,7.9-6.5,0,.1-.2.2-.3.3-.5.3-1,.5-1.5.5s-.5,0-.8-.1c-.4-.1-.9-.4-1.3-1-.7,0-1.4,0-1.9-.4-.6-.4-1-1.2-1-2s.5-1.7,1.2-2.2c.3-.1.5-.2.8-.3.1-.4.4-.8.9-1.2,1.2-.8,3,.2,3.6.5.5.3.6.9.4,1.4-.3.5-.9.6-1.4.4-.5-.3-1.3-.6-1.5-.5,0,0,0,.4,0,.4.1.4,0,.8-.4,1.1-.3.2-.8.2-1.1,0,0,0-.2,0-.3,0-.1,0-.2.2-.2.4s0,.3.1.3c.2.1.5.2,1,0,.3-.1.5,0,.8,0,.2.1.4.3.5.6,0,.2.2.5.4.6.2,0,.4,0,.6-.1.5-.3,1.1-.2,1.4.3,0,0,.1.2.1.3,0-.3,0-.5,0-.8v-6c0-.1,0-.3,0-.4,0,.5-.5.9-1,.9Z" fill="__FILL_COLOR__"/>   </g>   <path d="M12.5,23c-.6,0-1-.4-1-1s.4-1,1-1c3,0,5.5-2.5,5.5-5.5v-6.5c0-3.3-2.7-6-6-6s-1-.4-1-1,.4-1,1-1c4.4,0,8,3.6,8,8v6.5c0,4.1-3.4,7.5-7.5,7.5Z" fill="__FILL_COLOR__"/>   <path d="M11.5,23c-4.1,0-7.5-3.4-7.5-7.5v-6.5C4,4.6,7.6,1,12,1s1,.4,1,1-.4,1-1,1c-3.3,0-6,2.7-6,6v6.5c0,3,2.5,5.5,5.5,5.5s1,.4,1,1-.4,1-1,1Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M10 18C10 10.268 16.268 4 24 4C31.732 4 38 10.268 38 18V30C38 37.732 31.732 44 24 44C16.268 44 10 37.732 10 30V18Z"/><path d="M10 17L38 17"/><path d="M22 11L26 11"/><path d="M10 26C10 26 15.4 25.4 17 27C18.6 28.6 18 30.3687 18 30.3687C21 30.3687 24 30.527 24 34C24 36.5 20 38 17.5 36.3687C17.5 38.5 17 40 14 40"/><path d="M38 23C38 23 34.5 21 33 22C31.5 23 32 25 32 25C30.5 24 28 25 28 27.5C28 30 30.5 31 33 30C34 33 36.5 33 38 32"/><path d="M25 44V44C32.1797 44 38 38.1797 38 31V18C38 10.268 31.732 4 24 4V4"/><path d="M23 44V44C15.8203 44 10 38.1797 10 31V18C10 10.268 16.268 4 24 4V4"/>';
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

module.exports = AirplaneWindow;
