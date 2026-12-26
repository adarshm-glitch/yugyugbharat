import { SEATS } from '../../../data/yatra/vidya';
import { two } from '../../dhara/kit';
import { places } from '../kit';
export default (host: HTMLElement) => places(host, { label: two('विद्या के पीठ', 'Seats of learning'), view: [-2, 2, 357, 384], size: 15, list: SEATS });
