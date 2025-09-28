// Mock AI analysis for welding defects
export interface DefectResult {
  isGoodWeld: boolean;
  confidence: number;
  defectType?: string;
  defectDescription?: string;
  severity?: 'Low' | 'Medium' | 'High';
  recommendations?: string[];
}

const defectTypes = [
  {
    type: 'Porosity',
    description: 'Gas bubbles trapped in the weld metal creating small holes or cavities',
    causes: ['Contaminated base metal', 'Improper shielding gas', 'Excessive welding speed'],
    recommendations: [
      'Clean base metal thoroughly before welding',
      'Check shielding gas flow rate and coverage',
      'Reduce welding speed to allow gas escape'
    ]
  },
  {
    type: 'Incomplete Fusion',
    description: 'Lack of fusion between weld metal and base metal or between weld passes',
    causes: ['Insufficient heat input', 'Poor joint preparation', 'Incorrect welding technique'],
    recommendations: [
      'Increase welding current or reduce travel speed',
      'Improve joint preparation and cleaning',
      'Adjust welding angle and technique'
    ]
  },
  {
    type: 'Undercut',
    description: 'Groove or channel formed at the toe of the weld',
    causes: ['Excessive welding current', 'Fast travel speed', 'Improper electrode angle'],
    recommendations: [
      'Reduce welding current',
      'Decrease travel speed',
      'Adjust electrode angle to 15-30 degrees'
    ]
  },
  {
    type: 'Crack',
    description: 'Linear discontinuity in the weld or heat-affected zone',
    causes: ['High restraint', 'Rapid cooling', 'Hydrogen contamination'],
    recommendations: [
      'Preheat base metal to reduce cooling rate',
      'Use low-hydrogen electrodes',
      'Reduce joint restraint where possible'
    ]
  },
  {
    type: 'Excessive Spatter',
    description: 'Metal particles expelled during welding that stick to the base metal',
    causes: ['Excessive current', 'Long arc length', 'Contaminated base metal'],
    recommendations: [
      'Reduce welding current',
      'Maintain proper arc length',
      'Use anti-spatter spray on base metal'
    ]
  }
];

export function analyzeWeldDefects(imageData: string): DefectResult {
  // Simulate processing time
  const isGoodWeld = Math.random() > 0.4; // 60% chance of defect for demo
  const confidence = Math.random() * 0.3 + 0.7; // 70-100% confidence
  
  if (isGoodWeld) {
    return {
      isGoodWeld: true,
      confidence: confidence
    };
  }
  
  // Select random defect for demo
  const randomDefect = defectTypes[Math.floor(Math.random() * defectTypes.length)];
  const severity: 'Low' | 'Medium' | 'High' = ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)] as 'Low' | 'Medium' | 'High';
  
  return {
    isGoodWeld: false,
    confidence: confidence,
    defectType: randomDefect.type,
    defectDescription: randomDefect.description,
    severity: severity,
    recommendations: randomDefect.recommendations
  };
}