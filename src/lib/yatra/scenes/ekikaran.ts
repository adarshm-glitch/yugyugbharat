import { JOINED, UNION } from '../../../data/yatra/nirman';
import { two } from '../../dhara/kit';
import { ages } from '../kit';
export default (host: HTMLElement) => ages(host, { label: two('भारत का एकीकरण', 'The joining of India'), view: [-2, 2, 357, 384], size: 15, list: JOINED, min: 1947, max: 1975, start: 1947, year: String, go: two('देश जोड़िए', 'Join the country'), kinds: UNION });
