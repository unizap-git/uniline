'use strict';

var React = require('react');

function NuclearPlant(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M4,44h40" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M12,14h24" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M24,8l0.8-0.8c0.8-0.8 1.8-1.2,2.8-1.2h0.6c1,0,2-0.4,2.8-1.2l0.8-0.8" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>   <path d="M41.2,35c0-0.8-0.2-1.8-0.6-2.6l-3.4-10c0-0.6-0.2-1-0.4-1.6l-0.8-7c0-1-1-1.8-2-1.8H14c-1,0-1.8 0.8-2,1.8l-0.8,7c0,0.6,0,1-0.4 1.6l-3.4,10c-0.2 0.8-0.4 1.8-0.6,2.6l-0.8,8.8c0,0.6,0,1.2 0.6 1.6 0.4 0.4 1 0.6 1.4 0.6h32c0.6,0,1.2-0.2 1.4-0.6 0.4-0.4 0.6-1 0.6-1.6l-0.8-8.8ZM17.4,24.8c1.8-1.8,4-2.8,6.6-2.8s4.8 1,6.6,2.8c0.8 0.8 0.8,2,0,2.8-0.4 0.4-0.8 0.6-1.4 0.6s-1-0.2-1.4-0.6c-2-2-5.4-2-7.2,0-0.8 0.8-2,0.8-2.8,0-0.8-0.8-0.8-2,0-2.8ZM23.2,38.2c-0.4 0.8-1 1.2-1.8 1.2s-0.6,0-0.8,0c-1.2-0.4-2.2-1.2-3-2-1.6-1.6-2.4-3.8-2.4-6.2s0.8-2,2-2,2,0.8,2,2,0.4,2.6 1.4,3.4c0.4 0.4 1 0.8 1.6 1.2 1 0.4 1.4 1.6 1,2.6ZM22,31c0-1.2 0.8-2,2-2s2,0.8,2,2-0.8,2-2,2-2-0.8-2-2ZM30.6,37.2c-0.8 0.8-1.8 1.6-3,2-0.2,0-0.6,0-0.8,0-0.8,0-1.6-0.4-1.8-1.2-0.4-1,0-2.2 1-2.6 0.6-0.2 1.2-0.6 1.6-1.2 0.8-1 1.4-2.2 1.4-3.4s0.8-2,2-2,2,0.8,2,2c0,2.4-0.8,4.6-2.4,6.2Z" fill="__FILL_COLOR__"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M4 44H44"/><path d="M12 14H36"/><path d="M14 14H24H34L34.8772 21.0175C34.9589 21.6709 35.1049 22.3147 35.3131 22.9394L38.6474 32.9422C38.8817 33.6452 39.0372 34.3721 39.1109 35.1095L40 44H8L8.88905 35.1095C8.96279 34.3721 9.11826 33.6452 9.35259 32.9422L12.6869 22.9394C12.8951 22.3147 13.0411 21.6709 13.1228 21.0175L14 14Z"/><path d="M24 8L24.8284 7.17157C25.5786 6.42143 26.596 6 27.6569 6H28.3431C29.404 6 30.4214 5.57857 31.1716 4.82843L32 4"/><path d="M17 31C17 32.8728 17.7354 34.5738 18.9333 35.83C19.5891 36.5178 20.3836 37.0722 21.2718 37.4484"/><path d="M31.0004 31C31.0004 32.8728 30.2649 34.5738 29.0671 35.83C28.4112 36.5178 27.6168 37.0722 26.7285 37.4484"/><path d="M18.9336 26.17C20.2085 24.8331 22.0071 24 24.0003 24C25.9935 24 27.7922 24.8331 29.067 26.17"/><circle cx="24" cy="31" r="2"/>';
    
  }

  return React.createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: fill ? undefined : color,
    strokeWidth: fill ? undefined : strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: className,
    style: style,
    dangerouslySetInnerHTML: { __html: svgContent }
  });
}

module.exports = NuclearPlant;
