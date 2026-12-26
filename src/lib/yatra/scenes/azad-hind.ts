import { DELHI } from '../../../data/yatra/sangram';
import { two } from '../../dhara/kit';
import { journey } from '../kit';
export default (host: HTMLElement) => journey(host, { label: two('सिंगापुर से दिल्ली', 'From Singapore to Delhi'), view: [62, 74, 400, 396], size: 19, stops: DELHI, go: two('साथ चलिए', 'March along'), bend: 0.16, mark: 'M-4 8V-9M-4 -9H8L5 -5L8 -1H-4' });
