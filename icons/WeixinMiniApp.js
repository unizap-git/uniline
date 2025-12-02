'use strict';

var React = require('react');

function WeixinMiniApp(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M24,2C11.8,2,2,11.8,2,24s9.8,22,22,22,22-9.8,22-22S36.2,2,24,2ZM35.4,21.6c-0.6 1.2-1.4,2.4-2.6,3.2-1.2 0.8-2.4 1.2-3.8 1.2s-2-0.8-2-2,0.8-2,2-2,1.2,0,1.6-0.6c0.4-0.4 0.8-0.8 1.2-1.4 0.2-0.6 0.2-1.2,0-1.8,0-0.6-0.4-1.2-0.8-1.6-0.4-0.4-1-0.8-1.6-0.8-0.6,0-1.2,0-1.8,0-0.6 0.2-1 0.6-1.4 1.2-0.4 0.4-0.6 1-0.6 1.6v10c0,1.4-0.4,2.8-1.2,3.8-0.8 1.2-1.8,2-3.2,2.6-0.8 0.4-1.8 0.6-2.6 0.6s-1,0-1.4,0c-1.4-0.2-2.6-1-3.6-2s-1.6-2.2-2-3.6c-0.2-1.4,0-2.8 0.4-4s1.4-2.4,2.6-3.2c1.2-0.8,2.4-1.2,3.8-1.2s2,0.8,2,2-0.8,2-2,2-1.2,0-1.6 0.6c-0.4 0.4-0.8 0.8-1.2 1.4-0.2 0.6-0.2 1.2,0,1.8,0,0.6 0.4 1.2 0.8 1.6 0.4 0.4 1 0.8 1.6 0.8 0.6,0,1.2,0,1.8,0,0.6-0.2 1-0.6 1.4-1.2 0.4-0.4 0.6-1 0.6-1.6v-10c0-1.4 0.4-2.8 1.2-3.8 0.8-1.2 1.8-2,3.2-2.6 1.2-0.6,2.6-0.6,4-0.4 1.4 0.2,2.6 1,3.6,2s1.6,2.2,2,3.6,0,2.8-0.4,4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z"/><path d="M29 24C29.9889 24 30.9556 23.7068 31.7779 23.1574C32.6001 22.6079 33.241 21.827 33.6194 20.9134C33.9978 19.9998 34.0969 18.9945 33.9039 18.0246C33.711 17.0546 33.2348 16.1637 32.5355 15.4645C31.8363 14.7652 30.9454 14.289 29.9755 14.0961C29.0055 13.9031 28.0002 14.0022 27.0866 14.3806C26.173 14.759 25.3921 15.3999 24.8427 16.2222C24.2932 17.0444 24 18.0111 24 19V29C24 29.9889 23.7068 30.9556 23.1574 31.7779C22.6079 32.6001 21.8271 33.241 20.9134 33.6194C19.9998 33.9978 18.9945 34.0969 18.0246 33.9039C17.0546 33.711 16.1637 33.2348 15.4645 32.5355C14.7652 31.8363 14.289 30.9454 14.0961 29.9755C13.9031 29.0055 14.0022 28.0002 14.3806 27.0866C14.759 26.173 15.3999 25.3921 16.2222 24.8427C17.0444 24.2932 18.0111 24 19 24"/>';
    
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

module.exports = WeixinMiniApp;
