'use strict';

var React = require('react');

function Cell(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For stroke-based solid icons, replace both stroke and fill colors
    svgContent = '<path d="M28.4,21.8c0,2.6 0.6,4.4,2,5.4,2.2 1.6,7.4 1.8,11.6-5.4,4.2-7.2,0-11-1.4-11.8-1-0.4-2-0.6-3.2-0.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M31,28c-1.2 1.4-1.4,3.2-0.4,5 1.4,3,5,2.4,7,5 1.2 1.6 1.6,3.4 1.4,5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M36.4,2.8c-2.2-1.8-6.4-3.2-14.6 0.4-1.4 0.6-2.6 1.2-4.2,2-2.8 1.6-5.4,3.4-7.4,5.4-5,5-6.2,10.4-3.4,14.2h0c1.6,2.2,4.6,3.4,8,3.4s5.2-0.6,8.2-1.8c2.8-1,5.6-2.6,8.4-4.6,2.2-1.4,3.8-3.2,5-4.8,4.4-6,2.4-12-0.4-14.2ZM29.8,22.2c-0.2 0.8-1 1.4-1.8 1.4s-0.4,0-0.6,0c-4-1.4-6.6-3-8.8-5.4-2.2-2.4-3.8-5.4-4.2-8.8,0-1 0.6-2.2 1.6-2.2 1,0,2.2 0.6,2.2 1.6 0.4,2.6 1.4,4.8,3.2,6.6 1.8 1.8,3.8,3.2,7.2,4.4 1 0.4 1.6 1.6 1.2,2.6Z" fill="__FILL_COLOR__"/>   <path d="M10,25c-5.8,5.6-7.4,10-4.8,12.8,4,4.4,7.8-1.2,12.8-1.2s6,2.2,7.8,6.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M35,16c-1 1.4-2.6,3-4.6,4.4-2.8,2-5.4,3.4-8,4.4" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>   <path d="M22.4,5c-1.2 0.6-2.6 1.2-4,2-2.8 1.6-5.2,3.2-6.8,5" fill="none" stroke="__STROKE_COLOR__" stroke-linecap="round" stroke-miterlimit="2" stroke-width="4"/>'.replace(/__STROKE_COLOR__/g, color).replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M28.4165 21.8466C28.2998 24.4327 28.9576 26.2456 30.3899 27.2851C32.5385 28.8445 37.8372 29.0273 42.0342 21.8466C46.2313 14.6658 42.1598 10.7653 40.6133 10.1148C39.5823 9.68111 38.546 9.51854 37.5044 9.62707"/><path d="M31.0138 28.0061C29.7932 29.4196 29.6591 31.1176 30.6115 33.1C32.0401 36.0735 35.6988 35.5388 37.5277 38.0157C38.747 39.6671 39.2088 41.3285 38.9132 43"/><path fill-rule="evenodd" clip-rule="evenodd" d="M8.50434 23.6397C10.7641 26.6609 16.1663 27.0551 22.5 24.6306C25.0645 23.649 27.7817 22.2052 30.5049 20.2867C32.5577 18.8404 34.0451 17.3644 35.0919 15.92C38.8633 10.716 36.9159 5.92222 35.0919 4.40635C33.1156 2.76399 29.322 2.08888 22.5 5.03345C21.2777 5.56103 19.9582 6.20481 18.5345 6.98005C15.7374 8.50312 13.4336 10.2232 11.6622 11.9999C7.4997 16.1749 6.27733 20.6622 8.50434 23.6397Z"/><path d="M16.2451 8.83911C16.6842 11.7889 17.9165 14.368 19.9419 16.5764C21.9673 18.7848 24.3883 20.195 28 21.4999"/><path d="M9.98149 24.9998C4.15571 30.6503 2.58552 34.9286 5.27092 37.8346C9.29902 42.1936 13.0878 36.6267 18.1666 36.6267C21.5524 36.6267 24.1636 38.751 26 42.9998"/><path d="M35.0919 15.9199C34.0451 17.3643 32.5577 18.8403 30.5049 20.2866C27.7817 22.2052 25.0645 23.6489 22.5 24.6306"/><path d="M22.4999 5.03345C21.2776 5.56103 19.9581 6.20481 18.5344 6.98004C15.7374 8.50312 13.4335 10.2232 11.6621 11.9999"/>';
    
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

module.exports = Cell;
