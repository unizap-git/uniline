'use strict';

var React = require('react');

function BreadSlice(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M23.985 6.02204c-3.8428 0.02878-7.70376 0.74038-12.5101 2.0482-0.0361 0.00982-0.0719 0.02064-0.10738 0.03248-1.82488 0.60832-3.20646 1.581-4.12 2.85996C6.33732 12.237 6 13.66382 6 15.00012c0 1.27394 0.3079 2.91622 1.179 4.30996 0.6285 1.00552 1.56406 1.88572 2.821 2.34712V38c0 2.2092 1.79086 4 4 4h20c2.2092 0 4-1.7908 4-4v-16.3428c1.257-0.4614 2.1924-1.3416 2.821-2.34712C41.692 17.91634 42 16.27406 42 15.00012c0-1.3363-0.3374-2.76312-1.2476-4.03744-0.9134-1.27896-2.295-2.25164-4.12-2.85996-0.0354-0.01184-0.0712-0.02266-0.1072-0.03248-4.8064-1.30782-8.6674-2.01942-12.5102-2.0482h-0.03Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M10.5,39.7v-20.2c-3.4,0-4.5-3.4-4.5-5.6s1.1-4.5,4.5-5.6c5.3-1.4,9.5-2.2,13.5-2.2,4,0,8.2.8,13.5,2.2,3.4,1.1,4.5,3.4,4.5,5.6s-1.1,5.6-4.5,5.6v20.2c0,1.2-1,2.2-2.2,2.2H12.8c-1.2,0-2.2-1-2.2-2.2Z"/>';
    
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

module.exports = BreadSlice;
