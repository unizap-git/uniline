'use strict';

var React = require('react');

function BoosterCarSeat(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M22.8,13c0,0-.1-.2-.2-.2,0,0,.1.1.2.2Z" fill="__FILL_COLOR__"/>     <path d="M2.8,11.8c-.7.5-1.3.8-1.3.8,0,0-.1.1-.2.2,0,0,.2-.2.3-.2.5-.2,1.1,0,1.3.4,0,0,.8,1.5,3.1,1.5h12c1.9,0,3.2-1.6,3.2-1.6.3-.4.9-.5,1.3-.2,0,0,0,0-.1,0,0,0-.6-.3-1.4-.8-2.5-1.5-4-3.1-4-4.2l.8-3.6h3.2c.6,0,1-.4,1-1s-.4-1-1-1h-4c-.5,0-.9.3-1,.8l-.8,3.7h-6.4l-.8-3.7c-.1-.5-.5-.8-1-.8H3c-.6,0-1,.4-1,1s.4,1,1,1h3.2l.8,3.6c0,.7-1.2,2.2-4.2,4.3Z" fill="__FILL_COLOR__"/>     <path d="M23,13.4c0-.1,0-.2-.1-.3,0,.1.1.2.1.3Z" fill="__FILL_COLOR__"/>     <path d="M1,13.3c0,0,0,.2,0,.2,0,0,0-.2,0-.2Z" fill="__FILL_COLOR__"/>     <path d="M22.8,14.1c0,0-1.8,2.4-4.8,2.4H6c-3.6,0-4.8-2.4-4.9-2.6s0-.2,0-.3c0,0,0,.1,0,.2,0,0,.5,1.6,1.8,4.1s2.2,3.1,2.8,3.6c.3.3.7.4,1.2.4h10.8c.5,0,1-.2,1.3-.5.5-.5,1.5-1.6,2.4-3.5,1.3-2.6,1.6-4.2,1.6-4.3,0,0,0-.2,0-.3,0,.2,0,.5-.2.7Z" fill="__FILL_COLOR__"/>     <path d="M1.2,12.9c0,0-.1.2-.2.3,0-.1,0-.2.2-.3Z" fill="__FILL_COLOR__"/>   </g>   <path d="M3.8,18.5c-.4,0-.7-.2-.9-.6-1.3-2.5-1.8-4.1-1.8-4.1-.1-.4,0-.9.4-1.2,0,0,.5-.3,1.3-.8.5-.3,1.1-.2,1.4.3.3.5.2,1.1-.3,1.4-.3.2-.5.3-.7.4.3.7.7,1.7,1.4,3.1s0,1.1-.4,1.3c-.1,0-.3.1-.4.1Z" fill="__FILL_COLOR__"/>   <path d="M20.5,18.5c-.2,0-.3,0-.4-.1-.5-.2-.7-.8-.4-1.3.7-1.4,1-2.4,1.2-3-.2-.1-.5-.3-.9-.5-.5-.3-.6-.9-.3-1.4.3-.5.9-.6,1.4-.3.8.5,1.4.8,1.4.8.4.2.6.6.5,1.1,0,0-.3,1.7-1.6,4.3-.2.4-.5.6-.9.6Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M32 15H16C16 18.47 10.2205 22.9032 6.68333 25.2915C5.12368 26.3445 4 27 4 27C4 27 5 30 7.5 35C9.39377 38.7875 11.5745 40.8536 12.5207 41.6329C12.8255 41.8839 13.2107 42 13.6055 42H35.2984C35.7526 42 36.1923 41.8455 36.5149 41.5258C37.3745 40.6737 39.1873 38.6255 41 35C43.5 30 44 27 44 27C44 27 42.7219 26.361 41 25.2915C37.4456 23.0838 32 19.0419 32 15Z"/><path d="M32 15L34 6L42 6.00001"/><path d="M16 15L14 6L6 6.00001"/><path d="M4 27C4 27 6 31 12 31C18 31 31 31 36 31C41 31 44 27 44 27"/><path d="M7.5 35.0001C5 30.0001 4 27.0001 4 27.0001C4 27.0001 5.12368 26.3446 6.68333 25.2915"/><path d="M41 35.0001C43.5 30.0001 44 27.0001 44 27.0001C44 27.0001 42.7219 26.361 41 25.2915"/>';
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

module.exports = BoosterCarSeat;
