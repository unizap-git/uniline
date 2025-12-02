'use strict';

var React = require('react');

function CandyCane(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="m22 18.32636-10-1.6034V21C12 23.7614 14.23858 26 17 26s5-2.2386 5-5V18.32636ZM12.2808 12.71688 22 14.27528V4.17542c-2.28988 0.39976-4.45656 1.46056-6.17404 2.94948-1.66756 1.44566-2.9917 3.37034-3.54516 5.59198ZM26 4.17542v9.82464h9.9468c-0.2954-2.76428-1.7918-5.15774-3.7728-6.87516-1.7174-1.48892-3.8842-2.5497-6.174-2.94948Zm10 13.82464h-10V22h10V18.00006ZM36 26h-10v4h10v-4Zm0 8h-10v5c0 2.7614 2.2386 5 5 5s5-2.2386 5-5V34Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M20,16c0-1.7,1-4,4-4M20,16v5c0,1.7-1.3,3-3,3s-3-1.3-3-3v-6M20,16l-6-1M24,12c3,0,4,2.3,4,4M24,12v-6M14,15c0-5,5-9,10-9M24,6c5,0,10,4,10,9v24c0,1.7-1.3,3-3,3s-3-1.3-3-3v-23M28,16h6M28,24h6M28,32h6"/>';
    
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

module.exports = CandyCane;
