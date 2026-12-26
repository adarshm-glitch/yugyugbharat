import { CLOUD } from '../../../data/yatra/kala';
import { two } from '../../dhara/kit';
import { journey } from '../kit';
export default (host: HTMLElement) => journey(host, { label: two('मेघ का मार्ग', 'The way of the cloud'), view: [42, 62, 170, 160], size: 9, stops: CLOUD, go: two('मेघ के साथ उड़िए', 'Fly with the cloud'), bend: 0.2, mark: 'M-9 5C-14 5 -14 -2 -9 -2C-9 -8 0 -10 2 -5C7 -8 13 -3 9 1C14 2 12 6 8 5Z' });
