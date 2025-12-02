'use strict';

var React = require('react');

function Teeth(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M34.4,3h-0.8c-2.6 0.4-4.2 1.4-5.6,2-1.4 0.8-2.4 1.2-4,1.2s-2.6-0.6-4-1.2c-1.4-0.8-3.2-1.6-5.6-2h-1.2c0,0-0.4,0-0.6,0-3,0-5.8 1.4-7.8,3.6-2,2.2-3,5-2.8,8,0,2.4 1.4,4.6,2.4,6.8 0.6 1.2 1.4,2.6 1.6,3.6 1,3.4 1.6,5.4 1.8,8.6 0.6,4.8 1.8,11.4,7,11.4s4.6-3.8,7.2-9.8c0.6-1.2 1.2-2.8 1.8-4,0.4 1 1,2.4 1.4,3.4,2.2,5.4,4.2,10.4,7.6,10.4s6.4-0.8,7.2-11.4c0-2.6 0.8-5.2 1.8-8.4 0.4-1 1-2.4 1.8-3.6 1.2-2,2.4-4.2,2.4-6.4v-0.6c0-6.4-5.2-11.6-11.6-11.6ZM32.6,15.8c1 0.4 1.6 1.4 1.2,2.6-0.2 0.8-1 1.4-2,1.4s-0.4,0-0.6,0l-7.6-2.4-7.6,2.4c-0.2,0-0.4,0-0.6,0-0.8,0-1.6-0.6-2-1.4-0.4-1 0.2-2.2 1.2-2.6l2.4-0.8-2.4-0.8c-1-0.4-1.6-1.4-1.2-2.6 0.4-1 1.4-1.6,2.6-1.2l7.6,2.4,7.6-2.4c1-0.4,2.2 0.2,2.6 1.2 0.4 1-0.2,2.2-1.2,2.6l-2.4 0.8,2.4 0.8Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path fill-rule="evenodd" clip-rule="evenodd" d="M13.1172 5H14.0026C18.6687 5.68989 19.9341 8.33825 24.0003 8.33825C28.0664 8.33825 29.3314 5.69005 33.9978 5H34.5003C39.747 5 44.0003 9.25329 44.0003 14.5V15.1259C44.0003 18.0287 40.9091 21.3433 40.0003 24.4829C39.035 27.8174 38.3737 30.5425 38.1796 33.3943C37.7248 40.0751 35.447 43 33.0003 43C29.3465 43 26.1017 28.0251 24.0627 28.0251C22.0237 28.0251 17.9776 43 15.0003 43C13.1832 43 10.8293 41.9254 9.94554 33.3943C9.59391 30 9.00122 27.9407 8.00028 24.4829C7.1205 21.4437 4.15199 17.8111 4.00028 14.5511C3.76597 9.51593 7.65782 5.24419 12.693 5.00988C12.8343 5.00331 12.9757 5.00002 13.1172 5Z"/><path d="M15.4824 12.4634L32.0005 17.7887"/><path d="M15.4824 17.7886L32.0005 12.4632"/>';
    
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

module.exports = Teeth;
