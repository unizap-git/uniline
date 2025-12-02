'use strict';

var React = require('react');

function Elephant(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M45.8,28.2c0-0.8-0.6-1.4-1.4-1.6-0.8-0.2-1.6,0-2,0.6-0.4 0.6-1.4 1-2,1v-12.6c0,0,0-0.2,0-0.4-0.6-3.4-3.6-9.6-11.2-9.2h-6.8s0,0,0,0v4h0c-0.8,0-2,0.6-3 1.8-0.8 0.8-1.8,2.6-1.4,5.2 0.2 1.6 1.2,3.4,4,3.8 0.8,0,2.8,0,4.2-3.2l3.6 1.6c-2.2,5-5.8,5.6-7.6,5.6-0.2,0-0.4,0-0.6,0-4-0.4-6.8-3-7.6-7-0.6-2.8,0-5.6 1.8-7.8-3-0.4-7 0.4-9.8,2.6-1.8 1.4-4,4.4-4,9.4v18.2c0,1.2 0.8,2,2,2h5.8c1.2,0,2-0.8,2-2v-4.2h12.8v4.2c0,1.2 0.8,2,2,2h5.8c1.2,0,2-0.8,2-2v-5c0.4 0.4 0.8 0.6 1.2 1 1.4 0.8,3.2 1.6,5.2 1,4-1,5.6-4,4.8-9ZM33,21c-1.2,0-2-0.8-2-2s0.8-2,2-2,2,0.8,2,2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M16.7942 12C12.7417 11.1116 4 12.1925 4 21.7874V40H9.86912V33.7811H26.638V40H32.5071V28.8949C33.2058 28.3026 34.4075 33.0231 36.6994 34.2253C38.0521 34.9349 39.2147 35.3968 40.4724 35.1137C43.1948 34.5009 44.4969 32.715 43.8261 28.4507C42.5685 29.9313 38.7955 31.5429 38.3763 28.4507C38.3763 24.8798 38.3763 15.5687 38.3763 15.5687C37.957 12.9035 35.5255 7.66183 29.1534 8.01719H22.2842C19.3497 8 14.9898 12.0148 15.9959 17.3452C16.3082 19 17.5 22.3045 21.7035 22.6757C23.3804 22.8238 26.1534 22.1427 27.8302 18.2336"/><circle cx="33" cy="19" r="2"/>';
    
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

module.exports = Elephant;
