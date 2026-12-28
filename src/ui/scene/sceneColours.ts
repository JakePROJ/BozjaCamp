export interface SceneColours {
  readonly skyTop: string;
  readonly skyMiddle: string;
  readonly skyLow: string;
  readonly moon: string;
  readonly star: string;
  readonly farHills: string;
  readonly nearHills: string;
  readonly canvas: string;
  readonly canvasShade: string;
  readonly lantern: string;
  readonly crystalLight: string;
  readonly crystalDark: string;
  readonly petal: string;
  readonly stem: string;
}

export const duskScene: SceneColours = {
  skyTop: '#1F1A3A',
  skyMiddle: '#51386B',
  skyLow: '#D9959A',
  moon: '#FFF1E2',
  star: '#FFE9DC',
  farHills: '#5B3F70',
  nearHills: '#33254A',
  canvas: '#F3DDD6',
  canvasShade: '#C99CA4',
  lantern: '#FFC987',
  crystalLight: '#C9F4EE',
  crystalDark: '#6FC2C4',
  petal: '#F2B8C6',
  stem: '#6E6090',
};

export const daylightScene: SceneColours = {
  skyTop: '#BFD9E6',
  skyMiddle: '#E3DCEB',
  skyLow: '#FBE3DC',
  moon: '#FFFFFF',
  star: '#FFFFFF',
  farHills: '#CDBBD6',
  nearHills: '#A98FB5',
  canvas: '#FFF8F4',
  canvasShade: '#E2BFC2',
  lantern: '#F2A65E',
  crystalLight: '#D9F7F3',
  crystalDark: '#4FA9AC',
  petal: '#C65C86',
  stem: '#6D8A6B',
};
