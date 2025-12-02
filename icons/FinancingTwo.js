'use strict';

var React = require('react');

function FinancingTwo(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M12,10v-3c0-1.6 1.4-3,3-3h26c1.6,0,3 1.4,3,3v26c0,1.6-1.4,3-3,3h-3" fill="none" stroke-miterlimit="2"/>   <path d="M35,8H7c-2.8,0-5,2.2-5,5v28c0,2.8,2.2,5,5,5h28c2.8,0,5-2.2,5-5V13c0-2.8-2.2-5-5-5ZM25.8,22h1.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-1.4c-0.8,3-3.2,5.4-6.4,6l3,3c0.8 0.8 0.8,2,0,2.8s-1 0.6-1.4 0.6-1,0-1.4-0.6l-6.2-6.2c-0.6-0.6-0.8-1.4-0.4-2.2s1-1.2 1.8-1.2h3c1.6,0,3-0.8,3.6-2.2h-6.8c-1.2,0-2-0.8-2-2s0.8-2,2-2h6.8c-0.8-1.2-2-2.2-3.6-2.2h-3c-1.2,0-2-0.8-2-2s0.8-2,2-2h12.4c1.2,0,2,0.8,2,2s-0.8,2-2,2h-2.2c0.4 0.6 0.8 1.4 0.8,2.2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13.1,11.3v-2.6c0-1.5,1.2-2.7,2.7-2.7h23.5c1.5,0,2.7,1.2,2.7,2.7v23.5c0,1.5-1.2,2.7-2.7,2.7h-2.7" stroke-miterlimit="2"/>   <rect x="5.9" y="11.3" width="30.8" height="30.8" rx="2.7" ry="2.7"/>   <path d="M26.9,18.5h-11.1M26.9,24h-11.1M21.3,35l-5.5-5.5h2.7c3,0,5.5-2.5,5.5-5.5s-2.5-5.5-5.5-5.5"/>';
    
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

module.exports = FinancingTwo;
