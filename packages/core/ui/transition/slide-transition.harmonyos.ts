import { Transition } from '.';

export class SlideTransition extends Transition {
	constructor(direction = 'left', duration?: number, curve?: any) {
		super(duration, curve);
		this.name = `slide${direction[0].toUpperCase()}${direction.slice(1)}`;
	}
}
