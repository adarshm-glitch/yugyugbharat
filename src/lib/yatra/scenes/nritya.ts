import { DANCES } from '../../../data/yatra/kala';
import { two } from '../../dhara/kit';
import { places } from '../kit';
export default (host: HTMLElement) => places(host, { label: two('शास्त्रीय नृत्य', 'Classical dances'), view: [-2, 2, 357, 384], size: 15, list: DANCES });
