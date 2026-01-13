import { Animation, createAnimation } from '@ionic/angular/standalone';

export const fadeAnimation = (baseEl: HTMLElement, opts?: any): Animation => {
  const enteringAnimation = createAnimation()
    .addElement(opts.enteringEl)
    .fromTo('opacity', 0, 1)
    .duration(300)
    .easing('ease-in-out');

  const leavingAnimation = createAnimation()
    .addElement(opts.leavingEl)
    .fromTo('opacity', 1, 0)
    .duration(300)
    .easing('ease-in-out');

  return createAnimation()
    .addAnimation([enteringAnimation, leavingAnimation]);
};
