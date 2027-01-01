import { useId } from 'react';

const benchmarks = {
  latency: {
    title: 'Query rewriting', context: 'Shopify',
    measure: 'Median latency relative to baseline',
    before: 'Baseline', after: 'Optimized', a: 100, b: 77, unit: '%',
    difference: '23% lower latency',
  },
  cache: {
    title: 'First-call latency', context: 'FlashInfer',
    measure: 'MXFP8 matrix multiplication on Blackwell',
    before: 'Compile kernel', after: 'Load from disk', a: 330, b: 40, unit: ' ms',
    difference: '290 ms saved',
  },
};

function Benchmark({ data }) {
  const hatch = useId();
  const { title, context, measure, before, after, a, b, unit, difference } = data;
  const span = 550;
  const end = span * b / a;
  return (
    <svg viewBox="0 0 640 360" className="plot" role="img"
      aria-label={context+' — '+measure+'. '+before+' '+a+unit+', '+after+' '+b+unit+'. '+difference+'.'}>
      <defs>
        <pattern id={hatch} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width="7" height="7" fill="#dce4df"/>
          <path d="M0 0V7" stroke="#90a89f" strokeWidth="2.5"/>
        </pattern>
      </defs>
      <g transform="translate(45,0)">
        <text className="figureTitle" y="64">{title}</text>
        <text className="figureKey" x={span} y="61" textAnchor="end">{context}</text>
        <text className="figureNote" y="95">{measure}</text>
        {[[before,a],[after,b]].map(([label,value],i) => (
          <g key={label} transform={'translate(0,'+(149+i*91)+')'}>
            <text>{label}</text>
            <text textAnchor="end" x={span} fontWeight="550">{value}{unit}</text>
            <rect y="14" width={span} height="30" rx="4" fill="#e9ece8"/>
            <rect className="resultBar" y="14" width={span*value/a} height="30" rx="4"
              fill={i ? '#236956' : 'url(#'+hatch+')'}/>
          </g>
        ))}
        <path d={'M'+end+' 294v7H550v-7'} fill="none" stroke="#aa512c" strokeWidth="1.5"/>
        <text x={span} y="329" fill="#994422" textAnchor="end" fontSize="18">{difference}</text>
      </g>
    </svg>
  );
}

function Routing() {
  return (
    <svg viewBox="0 0 640 360" className="plot" role="img"
      aria-label="Dynamic MoE research hypothesis. A router sends known inputs to existing experts. An unfamiliar input could be assigned to a new expert.">
      <text className="figureTitle" x="42" y="62">Dynamic MoE</text>
      <text className="figureNote" x="42" y="93">When should a model add an expert?</text>
      <g textAnchor="middle">
        {[0,1,2,3].map(i => {
          const added = i === 3;
          const y = 143 + i * 53;
          const color = added ? '#b44c25' : '#608177';
          const connection = 'M130 '+y+' C208 '+y+' 194 222 260 222 M374 222 C429 222 420 '+y+' 474 '+y;
          return (
            <g key={i}>
              <path d={connection} fill="none" stroke={color} strokeWidth={added?2.6:1.5} opacity={added?1:.57}/>
              {added && <path className="tokenFlow" d={connection} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="5 24"/>}
              {[0,1,2,3,4].map(j => <circle key={j} cx={54+j*16} cy={y} r={added?5.5:5} fill={color} opacity={.42+j*.14}/>)}
              <rect x="474" y={y-20} width="126" height="40" rx="6" fill={added?'#f9e8dc':'#e7eeea'}
                stroke={color} strokeDasharray={added?'5 4':undefined} strokeOpacity={added?1:.35}/>
              <text x="537" y={y+6} fontSize="18" fill={added?'#994422':'#284c42'}>{added?'New expert':'Expert '+(i+1)}</text>
            </g>
          );
        })}
        <rect x="259" y="194" width="116" height="56" rx="9" fill="#214b40"/>
        <text x="317" y="229" fill="white">Router</text>
      </g>
      <text x="45" y="336" fontSize="17" fill="#994422">Unfamiliar input</text>
    </svg>
  );
}

export default function ResearchFigure({ kind }) {
  return kind === 'routing' ? <Routing/> : <Benchmark data={benchmarks[kind]}/>;
}
