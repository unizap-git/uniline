'use strict';

var React = require('react');

function Stroopwafel(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" d="M21.9998 4.09876c-1.3792 0.13694-2.71744 0.41404-3.99992 0.81684V14h3.99992V4.09876ZM13.99988 6.67564C10.9636 8.43204 8.43192 10.96372 6.67552 14h7.32436V6.67564ZM4.91548 18c-0.4028 1.28248-0.6799 2.6206-0.81684 4h9.90124V18h-9.0844Zm-0.81684 8c0.13694 1.3794 0.41404 2.7176 0.81684 4h9.0844v-4H4.09864Zm2.57688 8c1.7564 3.0362 4.28808 5.568 7.32436 7.3244V34H6.67552Zm11.32436 9.0844c1.28248 0.4028 2.62072 0.68 3.99992 0.8168V34H17.99988v9.0844Zm7.99992 0.8168c1.3794-0.1368 2.7176-0.414 4-0.8168V34h-4v9.9012Zm8-2.5768c3.0364-1.7564 5.568-4.2882 7.3244-7.3244h-7.3244v7.3244ZM43.0842 30c0.4028-1.2824 0.68-2.6206 0.817-4h-9.9014v4h9.0844Zm0.817-8c-0.137-1.3794-0.4142-2.71752-0.817-4h-9.0844v4h9.9014Zm-2.577-8c-1.7564-3.03628-4.288-5.56796-7.3244-7.32436V14h7.3244Zm-11.3244-9.0844c-1.2824-0.4028-2.6206-0.6799-4-0.81684V14h4V4.9156ZM17.99988 18h3.99992v4H17.99988V18Zm0 8h3.99992v4H17.99988v-4Zm7.99992 0v4h4v-4h-4Zm0-4h4V18h-4v4Z"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M42.2,24c0,10-8.1,18.2-18.2,18.2M42.2,24c0-10-8.1-18.2-18.2-18.2M42.2,24h-10.1M24,42.2c-10,0-18.2-8.1-18.2-18.2M24,42.2v-10.1M5.8,24C5.8,14,14,5.8,24,5.8M5.8,24h10.1M24,5.8v10.1M15.9,7.7v8.2M15.9,15.9v8.1M15.9,15.9H7.7M15.9,15.9h8.1M15.9,24v8.1M15.9,24h8.1M15.9,32.1v8.2M15.9,32.1H7.7M15.9,32.1h8.1M24,15.9v8.1M24,15.9h8.1M24,24v8.1M24,24h8.1M24,32.1h8.1M32.1,7.7v8.2M32.1,15.9v8.1M32.1,15.9h8.2M32.1,24v8.1M32.1,32.1v8.2M32.1,32.1h8.2"/>';
    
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

module.exports = Stroopwafel;
