// 二期动效层：Motion（弹簧入场/滚动入场/hover）+ Anime.js（规则线描绘/直达行 stagger）
// 渐进增强：初始隐藏只由 html.js-anim 类控制（head 内联脚本加，带超时兜底），
// 本脚本失败或 JS 关闭时页面照常可读；prefers-reduced-motion 直接跳过。
import { animate, inView, hover } from 'motion';
import { animate as animeAnimate, stagger as animeStagger } from 'animejs';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealAll() {
  root.classList.remove('js-anim');
  document.querySelectorAll<HTMLElement>('.card,.workrow').forEach((el) => {
    el.style.opacity = '';
    el.style.transform = '';
  });
}

if (reduced) {
  revealAll();
} else {
  try {
    // —— 首屏入场（Motion 弹簧）——
    const hero: Array<[string, number]> = [
      ['.subtitle', 0],
      ['.giant', 0.08],
      ['.intro', 0.22],
      ['.proof', 0.32],
      ['.hero .btn', 0.42],
    ];
    let hasHero = false;
    for (const [sel, delay] of hero) {
      const el = document.querySelector(sel);
      if (!el) continue;
      hasHero = true;
      animate(el as HTMLElement, { opacity: [0, 1], y: [26, 0] },
        { type: 'spring', stiffness: 130, damping: 17, delay });
    }
    // —— Anime.js：赭红规则线描绘 + 直达行逐个浮现 ——
    const rule = document.querySelector('.rule');
    if (rule) {
      (rule as HTMLElement).style.transformOrigin = 'left center';
      animeAnimate(rule, { scaleX: [0, 1], duration: 700, delay: 260, ease: 'outExpo' });
    }
    const direct = document.querySelectorAll('.direct a');
    if (direct.length) {
      animeAnimate(direct, {
        opacity: [0, 1], translateY: [10, 0],
        delay: animeStagger(90, { start: 520 }), duration: 520, ease: 'outCubic',
      });
    }
    if (hasHero) setTimeout(() => root.classList.remove('js-anim'), 1400);
    else root.classList.remove('js-anim');

    // —— 卡片/作品行滚动入场（Motion inView）——
    const items = document.querySelectorAll<HTMLElement>('.card,.workrow');
    items.forEach((el) => { el.style.opacity = '0'; });
    inView('.card,.workrow', (el) => {
      animate(el as HTMLElement, { opacity: [0, 1], y: [22, 0] },
        { type: 'spring', stiffness: 150, damping: 20 });
    }, { margin: '0px 0px -8% 0px' });
    // 兜底：3 秒后还没触发的一律显形，绝不留隐形内容
    setTimeout(() => items.forEach((el) => { if (el.style.opacity === '0') el.style.opacity = '1'; }), 3000);

    // —— hover 微动效（Motion hover，仅精细指针）——
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      hover('.card', (el) => {
        animate(el as HTMLElement, { y: -3 }, { type: 'spring', stiffness: 300, damping: 22 });
        return () => animate(el as HTMLElement, { y: 0 }, { type: 'spring', stiffness: 300, damping: 24 });
      });
      hover('.btn', (el) => {
        animate(el as HTMLElement, { scale: 1.03 }, { type: 'spring', stiffness: 320, damping: 18 });
        return () => animate(el as HTMLElement, { scale: 1 }, { type: 'spring', stiffness: 320, damping: 20 });
      });
    }
  } catch (e) {
    revealAll();
  }
}
