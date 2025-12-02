'use strict';

var React = require('react');

function Romper(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path d="M43.8,8.4c-4-2.6-10.8-5.4-19.8-5.4S7.4,6.4,4.2,8.6c-1.4 1-2.2,2.8-1.6,4.4l2.2,7.2c0.6 1.8,2,2.8,3.8,2.8h3.6s0,10,0,10c0,2,1.4,3.6,3.4,4.2 0.8 0.2,2.2 0.8,2.8 1.8 1.6,2.4 1.6,4.8 1.6,4.8,0,1.2 0.8,2,2,2h4c1.2,0,2-0.8,2-2s0-2.4 1.6-4.8c0.8-1.2,2-1.6,2.8-1.8,2-0.6,3.4-2.2,3.4-4.2v-10h3.6c1.8,0,3.4-1.2,3.8-2.8l2.2-7.2c0.6-1.8,0-3.6-1.6-4.4ZM24,15c-4.4,0-8-3.6-8-8s0-1.4 0.2-2c0.2-1 1.4-1.8,2.4-1.4 1 0.2 1.8 1.4 1.4,2.4,0,0.4,0,0.6,0,1,0,2.2 1.8,4,4,4s4-1.8,4-4,0-0.6,0-1c-0.2-1 0.4-2.2 1.4-2.4 1-0.2,2.2 0.4,2.4 1.4,0,0.6 0.2 1.4 0.2,2,0,4.4-3.6,8-8,8Z" fill="__FILL_COLOR__"/>   <path d="M34.4,8.4c0,0-0.4,0-0.6,0-6.4-1.8-13.4-1.8-19.8,0-1 0.4-2.2-0.2-2.4-1.4-0.4-1 0.2-2.2 1.4-2.4,7-2,15-2,22,0,1 0.4 1.6 1.4 1.4,2.4-0.2 0.8-1 1.4-2,1.4Z" fill="__FILL_COLOR__"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M6.57241 19.5747L4.40745 12.3582C4.16338 11.5446 4.4545 10.6619 5.17189 10.2071C8.05736 8.37793 14.6413 5 24 5C33.3427 5 39.7999 8.36639 42.7589 10.1977C43.5067 10.6605 43.8274 11.5754 43.5747 12.4177L41.4276 19.5747C41.1738 20.4207 40.3952 21 39.5119 21H36C34.8954 21 34 21.8911 34 22.9957V33.0019C34 34.1065 33.0949 35.0132 32.0273 35.2966C30.7283 35.6415 29.0752 36.3873 28 38C26 41 26 44 26 44H22C22 44 22 41 20 38C18.9248 36.3873 17.2717 35.6415 15.9727 35.2966C14.9051 35.0132 14 34.1065 14 33.0019V22.9957C14 21.8911 13.1046 21 12 21H8.48806C7.60484 21 6.8262 20.4207 6.57241 19.5747Z"/><path d="M29.811 5.5C29.9344 5.97943 30 6.48205 30 7C30 10.3137 27.3137 13 24 13C20.6863 13 18 10.3137 18 7C18 6.48205 18.0656 5.97943 18.189 5.5"/><path d="M13.5 6.49375C16.4326 5.63028 19.9575 5 24 5C28.0425 5 31.5449 5.63028 34.4573 6.49375"/>';
    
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

module.exports = Romper;
