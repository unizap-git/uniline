'use strict';

var React = require('react');

function Vigo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<polygon points="10.6 16.1 14 14.1 10.6 12 10.6 16.1" fill="__FILL_COLOR__"/>   <path d="M21.1,10c-.1-.5-.3-.8-.4-1.1l-.2-.4c-.3-.7-.7-1.3-1-1.7-.6-.8-1.2-1.6-1.9-1.9-.3-.1-.7,0-.9,0-.3.2-.4.5-.4.8,0,.1,0,.3-.2.6,0-.8-.3-1.6-.8-2.3-.9-1.5-2.9-3.4-4.2-3-.5.2-.9.6-.9,1.2s-.5,1.9-.9,2.4c-.2.3-.6.6-.9.9-.1-.3-.3-.6-.7-.7-.4-.1-.7,0-1.1.1-.8.5-1.7,2-1.8,2-1.2,1.9-2.4,4-2.4,6.6,0,5.2,4.3,9.5,9.6,9.5s9.6-4.3,9.6-9.5-.2-2.5-.5-3.6ZM15.8,15.3l-4.2,2.6c-.3.2-.7.3-1,.3-1.1,0-1.9-.9-1.9-1.9v-4.4c0-.4,0-.7.3-1,.3-.4.7-.8,1.2-.9.5-.1,1,0,1.5.2l4.2,2.6c.2.1.4.3.5.5.4.7.2,1.6-.5,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
  } else {
    svgContent = '<path d="M24 44.125C33.5269 44.125 41.25 36.5094 41.25 27.1152C41.25 24.8089 40.9348 22.6141 40.2603 20.5237C39.8709 19.3169 39.5558 18.7406 39.093 17.6297C38.6302 16.5188 38.0145 15.5808 37.3134 14.6373C36.6123 13.6939 35.2464 11.8389 34.3008 11.4664C34.3008 12.9285 31.4285 18.0347 30.3258 18.2913C29.2231 18.5479 31.1407 12.9224 28.6979 9.07446C26.255 5.22647 22.3053 2.70049 22.3053 4.42961C22.3053 6.15873 21.2123 9.0621 20.1113 10.5015C19.0104 11.9408 17.2251 13.1774 15.9817 13.7582C14.7383 14.339 15.1885 10.8503 14.2551 11.4664C13.3144 12.0874 11.9773 13.8173 11.2742 14.903C8.81281 18.7041 6.75 22.418 6.75 27.1152C6.75 36.5094 14.4731 44.125 24 44.125Z"/><path d="M19.2959 23.7326V32.4698C19.2959 33.5069 20.1366 34.3477 21.1737 34.3477C21.5217 34.3477 21.8627 34.251 22.1589 34.0685L30.5444 28.9005C30.9859 28.6285 31.1232 28.05 30.8511 27.6086C30.7742 27.4838 30.6692 27.3788 30.5444 27.3019L22.1589 22.134C21.2761 21.5898 20.1192 21.8645 19.5751 22.7474C19.3926 23.0436 19.2959 23.3846 19.2959 23.7326Z"/>';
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

module.exports = Vigo;
