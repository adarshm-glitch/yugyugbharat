import { KINDS, RISINGS } from '../../../data/yatra/sangram';
import { two } from '../../dhara/kit';
import { ages } from '../kit';
export default (host: HTMLElement) => ages(host, { label: two('स्वाधीनता के संग्राम', 'The risings against British rule'), view: [-2, 2, 357, 384], size: 15, list: RISINGS, min: 1760, max: 1932, start: 1857, year: String, go: two('समय चलाइए', 'Let time run'), kinds: KINDS });
