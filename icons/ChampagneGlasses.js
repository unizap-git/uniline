'use strict';

var React = require('react');

function ChampagneGlasses(props) {
  var size = props.size !== undefined ? props.size : 24;
  var strokeWidth = props.strokeWidth !== undefined ? props.strokeWidth : 1.5;
  var color = props.color !== undefined ? props.color : 'currentColor';
  var fill = props.fill !== undefined ? props.fill : false;
  var className = props.className !== undefined ? props.className : '';
  var style = props.style !== undefined ? props.style : {};

  var svgContent;
  
  if (fill) {
    // For filled icons, replace the __FILL_COLOR__ placeholder with the actual color
    svgContent = '<path fill="__FILL_COLOR__" fill-rule="evenodd" d="M35.3294 7.38846c-0.1622-0.50502-0.5182-0.92494-0.99-1.16736-0.4718-0.24242-1.0206-0.2875-1.5256-0.1253l-11.4254 3.66924c-0.2526 0.08114-0.4778 0.20778-0.6698 0.36794C20.4956 10.04708 20.2532 10 20 10H8c-1.10456 0-2 0.89544-2 2v12c0 3.7276 2.54954 6.8598 6 7.748V38H10c-1.10456 0-2 0.8954-2 2s0.89544 2 2 2h8c1.10456 0 2-0.8954 2-2s-0.89544-2-2-2H16v-6.252c3.45046-0.8882 6-4.0204 6-7.748V18.2101l1.765 5.4959c1.1398 3.5492 4.525 5.7518 8.0818 5.5424l1.9116 5.9526-1.9042 0.6114c-1.0516 0.3378-1.6304 1.4642-1.2926 2.5158 0.3378 1.0516 1.464 1.6304 2.5158 1.2926l7.6168-2.4462c1.0516-0.3376 1.6304-1.464 1.2926-2.5156-0.3376-1.0518-1.464-1.6304-2.5156-1.2928l-1.9044 0.6116-1.9116-5.9526c3.0136-1.9006 4.4834-5.6624 3.3436-9.21148l-3.6694-11.42526ZM18 14v2H10V14h8Zm14.1326-3.48424 0.6116 1.9042-7.617 2.44618-0.6114-1.90422 7.6168-2.44616Z" clip-rule="evenodd"/>'.replace(/__FILL_COLOR__/g, color);
    
  } else {
    svgContent = '<path d="M12.7,30.8c3.7,0,6.8-3,6.8-6.8v-13.5H6v13.5c0,3.7,3,6.8,6.8,6.8ZM12.7,30.8v11.2M8.2,42h9M6,17.2h13.5M34.3,27.3c3.5-1.1,5.5-4.9,4.4-8.5l-4.1-12.9-12.9,4.1,4.1,12.9c1.1,3.5,4.9,5.5,8.5,4.4ZM34.3,27.3l3.4,10.7M33.5,39.4l8.6-2.8M23.8,16.6l12.9-4.1"/>';
    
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

module.exports = ChampagneGlasses;
