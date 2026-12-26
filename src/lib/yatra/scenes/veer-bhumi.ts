import { HEROES, KINDS } from '../../../data/yatra/shaurya';
import { two } from '../../dhara/kit';
import { ages } from '../kit';
export default (host: HTMLElement) => ages(host, { label: two('वीरों का मानचित्र', 'A map of the brave'), view: [-2, 2, 357, 384], size: 15, list: HEROES, min: 730, max: 1800, step: 1, start: 1576, year: String, go: two('समय चलाइए', 'Let time run'), kinds: KINDS });
