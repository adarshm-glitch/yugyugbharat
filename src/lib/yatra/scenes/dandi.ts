import { MARCH } from '../../../data/yatra/sangram';
import { two } from '../../dhara/kit';
import { journey } from '../kit';
export default (host: HTMLElement) => journey(host, { label: two('साबरमती से दांडी', 'From Sabarmati to Dandi'), view: [47, 172.500, 31, 35], size: 1.75, stops: MARCH, go: two('साथ चलिए', 'Walk along'), bend: 0.05 });
