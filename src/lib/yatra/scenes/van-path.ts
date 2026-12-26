import { PATH } from '../../../data/yatra/itihas';
import { two } from '../../dhara/kit';
import { journey } from '../kit';
export default (host: HTMLElement) => journey(host, { label: two('राम का पथ', 'The path of Rama'), view: [40, 96, 222, 288], size: 11, stops: PATH, go: two('साथ चलिए', 'Walk along') });
