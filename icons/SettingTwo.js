'use strict';

var React = require('react');

function SettingTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M22.5,8.7c-.1-.4-.6-.7-1-.7-1.1,0-2-.9-2-2s0-.6.2-.9c.2-.4.1-.9-.2-1.2-1.3-1.2-2.9-2.1-4.5-2.5-.5-.1-.9,0-1.2.5-.3.7-1,1.1-1.8,1.1s-1.4-.4-1.8-1.1c-.2-.4-.7-.6-1.2-.5-1.7.5-3.3,1.3-4.5,2.5-.3.3-.4.8-.2,1.2.1.3.2.6.2.9,0,1.1-.9,2-2,2-.4,0-.9.3-1,.7-.3,1.1-.5,2.2-.5,3.3s0,1.5.2,2.2c.1.5.6.8,1.1.8,1.1-.1,2.2.8,2.2,2,0,.5-.2.9-.5,1.3-.3.4-.3,1,0,1.3,1.3,1.4,3,2.4,4.8,2.9.5.2,1.1-.1,1.2-.7.3-.8,1-1.4,1.9-1.4s1.6.6,1.9,1.4c.1.4.5.7,1,.7s.2,0,.3,0c1.8-.5,3.5-1.5,4.8-2.9.4-.4.4-.9,0-1.3-.3-.4-.5-.8-.5-1.3,0-1.1.9-2,2-2s.1,0,.2,0c.5,0,1-.3,1.1-.8.1-.7.2-1.5.2-2.2,0-1.1-.2-2.2-.5-3.3ZM12,16.5c-2.5,0-4.5-2-4.5-4.5s2-4.5,4.5-4.5,4.5,2,4.5,4.5-2,4.5-4.5,4.5Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M18.2838 43.1713C14.9327 42.1736 11.9498 40.3213 9.58787 37.867C10.469 36.8227 11 35.4734 11 34.0001C11 30.6864 8.31371 28.0001 5 28.0001C4.79955 28.0001 4.60139 28.01 4.40599 28.0292C4.13979 26.7277 4 25.3803 4 24.0001C4 21.9095 4.32077 19.8938 4.91579 17.9995C4.94381 17.9999 4.97188 18.0001 5 18.0001C8.31371 18.0001 11 15.3138 11 12.0001C11 11.0488 10.7786 10.1493 10.3846 9.35011C12.6975 7.1995 15.5205 5.59002 18.6521 4.72314C19.6444 6.66819 21.6667 8.00013 24 8.00013C26.3333 8.00013 28.3556 6.66819 29.3479 4.72314C32.4795 5.59002 35.3025 7.1995 37.6154 9.35011C37.2214 10.1493 37 11.0488 37 12.0001C37 15.3138 39.6863 18.0001 43 18.0001C43.0281 18.0001 43.0562 17.9999 43.0842 17.9995C43.6792 19.8938 44 21.9095 44 24.0001C44 25.3803 43.8602 26.7277 43.594 28.0292C43.3986 28.01 43.2005 28.0001 43 28.0001C39.6863 28.0001 37 30.6864 37 34.0001C37 35.4734 37.531 36.8227 38.4121 37.867C36.0502 40.3213 33.0673 42.1736 29.7162 43.1713C28.9428 40.752 26.676 39.0001 24 39.0001C21.324 39.0001 19.0572 40.752 18.2838 43.1713Z"/><path d="M24 31C27.866 31 31 27.866 31 24C31 20.134 27.866 17 24 17C20.134 17 17 20.134 17 24C17 27.866 20.134 31 24 31Z"/>';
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

module.exports = SettingTwo;
