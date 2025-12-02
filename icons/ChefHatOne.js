'use strict';

var React = require('react');

function ChefHatOne(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<g>     <path d="M35,33H13c-1.2,0-2-0.8-2-2v9c0,2.2 1.8,4,4,4h18c2.2,0,4-1.8,4-4v-9c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>     <path d="M33.4,5c-0.8,0-1.4,0-2.2 0.2-2-2-4.8-3.2-7.6-3.2s-5.6 1.2-7.6,3.2c-0.4,0-1,0-1.4,0-5.8,0-10.6,4.8-10.6,10.6s2.8,8.4,7,10v5.4c0-1.2 0.8-2,2-2h5v-4c0-1.2 0.8-2,2-2s2,0.8,2,2v4h13c1.2,0,2,0.8,2,2v-5.4c4.2-1.6,7-5.4,7-10s-4.8-10.6-10.6-10.6Z" fill="__FILL_COLOR__"/>   </g>   <path d="M35,36c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>   <path d="M13,36c-1.2,0-2-0.8-2-2v-6c0-1.2 0.8-2,2-2s2,0.8,2,2v6c0,1.2-0.8,2-2,2Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M13 24.1246C9.01253 23.3584 6 19.851 6 15.64C6 10.8683 9.86826 7 14.64 7C15.4066 7 16.1498 7.09983 16.8574 7.2872C18.4398 5.28493 20.8898 4 23.64 4C26.4704 4 28.9829 5.36098 30.5588 7.46422C31.4372 7.16331 32.3795 7 33.36 7C38.1317 7 42 10.8683 42 15.64C42 19.851 38.9875 23.3584 35 24.1246V40C35 41.1046 34.1046 42 33 42H15C13.8954 42 13 41.1046 13 40V24.1246Z"/><path d="M13 31L35 31"/><path d="M20 25V31"/><path d="M35 28V34"/><path d="M13 28V34"/>';
    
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

module.exports = ChefHatOne;
