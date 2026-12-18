import { Icon } from '@iconify/react/offline';
import './icons.js';


export default function AppIcon({ name, ...props }) {
    return <Icon icon={name} aria-hidden="true" {...props} />;
}