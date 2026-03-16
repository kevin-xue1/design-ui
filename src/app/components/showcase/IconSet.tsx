import type React from "react";

export type IconProps = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
};

// SVG converted to React components with `currentColor` for Font Icon effect
export const HomeIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M11.4716 3.42847C11.7828 3.1611 12.2173 3.1611 12.5285 3.42847L21.5285 11.1611C21.843 11.4312 21.8789 11.9052 21.6088 12.2198C21.3387 12.5343 20.8647 12.5702 20.5501 12.3001L19.9998 11.8273V20.0003C19.9998 20.5526 19.5521 21.0003 18.9998 21.0003H5.00015C4.44787 21.0003 4.00015 20.5526 4.00015 20.0003V11.8273L3.44983 12.3001C3.13526 12.5702 2.66127 12.5343 2.39116 12.2198C2.12105 11.9052 2.15694 11.4312 2.4715 11.1611L11.4716 3.42847ZM6.00015 10.1086V19.0003H17.9998V10.1086L12.0001 4.95304L6.00015 10.1086ZM10 17.0003V14.0003H14V17.0003H10Z" fill="currentColor"/>
  </svg>
);

export const SettingsIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M10.8285 2.17056C11.3934 1.34148 12.6067 1.34148 13.1717 2.17056L13.8817 3.21255C14.0051 3.39366 14.1953 3.5152 14.414 3.55314L15.6749 3.77181C16.6806 3.94625 17.3402 4.88703 17.2016 5.9042L17.0272 7.1828C16.9968 7.40578 17.0637 7.63001 17.2144 7.81057L18.0832 8.85172C18.7765 9.68233 18.7765 10.8875 18.0832 11.7181L17.2144 12.7592C17.0637 12.9398 16.9968 13.164 17.0272 13.387L17.2016 14.6656C17.3402 15.6828 16.6806 16.6236 15.6749 16.798L14.414 17.0167C14.1953 17.0546 14.0051 17.1762 13.8817 17.3573L13.1717 18.3993C12.6067 19.2284 11.3934 19.2284 10.8285 18.3993L10.1184 17.3573C9.99499 17.1762 9.80486 17.0546 9.58614 17.0167L8.32529 16.798C7.31953 16.6236 6.65998 15.6828 6.79854 14.6656L6.97298 13.387C7.00331 13.164 6.93645 12.9398 6.78572 12.7592L5.91696 11.7181C5.22361 10.8875 5.22361 9.68233 5.91696 8.85172L6.78572 7.81057C6.93645 7.63001 7.00331 7.40578 6.97298 7.1828L6.79854 5.9042C6.65998 4.88703 7.31953 3.94625 8.32529 3.77181L9.58614 3.55314C9.80486 3.5152 9.99499 3.39366 10.1184 3.21255L10.8285 2.17056ZM12 7.50012C9.51472 7.50012 7.5 9.51484 7.5 12.0001C7.5 14.4854 9.51472 16.5001 12 16.5001C14.4853 16.5001 16.5 14.4854 16.5 12.0001C16.5 9.51484 14.4853 7.50012 12 7.50012ZM9.5 12.0001C9.5 10.6194 10.6193 9.50012 12 9.50012C13.3807 9.50012 14.5 10.6194 14.5 12.0001C14.5 13.3808 13.3807 14.5001 12 14.5001C10.6193 14.5001 9.5 13.3808 9.5 12.0001Z" fill="currentColor"/>
  </svg>
);

export const UserIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C8.68629 2 6 4.68629 6 8C6 11.3137 8.68629 14 12 14C15.3137 14 18 11.3137 18 8C18 4.68629 15.3137 2 12 2ZM8 8C8 5.79086 9.79086 4 12 4C14.2091 4 16 5.79086 16 8C16 10.2091 14.2091 12 12 12C9.79086 12 8 10.2091 8 8ZM5.28913 16.7111C7.03927 15.6599 9.38779 15 12 15C14.6122 15 16.9607 15.6599 18.7109 16.7111C20.3524 17.697 21.5 19.3444 21.5 21V22C21.5 22.5523 21.0523 23 20.5 23H3.5C2.94772 23 2.5 22.5523 2.5 22V21C2.5 19.3444 3.64765 17.697 5.28913 16.7111ZM12 17C9.61221 17 7.55018 17.5815 6.31971 18.3208C5.2384 18.9704 4.5 19.9829 4.5 21H19.5C19.5 19.9829 18.7616 18.9704 17.6803 18.3208C16.4498 17.5815 14.3878 17 12 17Z" fill="currentColor"/>
  </svg>
);

export const SearchIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C11.8385 18 13.5323 17.3802 14.9048 16.319L19.2929 20.7071C19.6834 21.0976 20.3166 21.0976 20.7071 20.7071C21.0976 20.3166 21.0976 19.6834 20.7071 19.2929L16.319 14.9048C17.3802 13.5323 18 11.8385 18 10C18 5.58172 14.4183 2 10 2ZM4 10C4 6.68629 6.68629 4 10 4C13.3137 4 16 6.68629 16 10C16 13.3137 13.3137 16 10 16C6.68629 16 4 13.3137 4 10Z" fill="currentColor"/>
  </svg>
);

export const BellIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M11 2.05204C11.3217 2.01777 11.655 2 12 2C16.4183 2 20 5.58172 20 10V14.5858L20.7071 15.2929C21.0976 15.6834 21.0976 16.3166 20.7071 16.7071C20.5196 16.8946 20.2652 17 20 17H4C3.73478 17 3.48043 16.8946 3.29289 16.7071C2.90237 16.3166 2.90237 15.6834 3.29289 15.2929L4 14.5858V10C4 6.51613 6.22687 3.55184 9.32488 2.3789C9.72895 4.41902 11.5305 6 13.7222 6C14.0044 6 14.2798 5.9686 14.5453 5.90886C14.242 3.65177 12.8252 1.83445 11 2.05204ZM18 10C18 6.68629 15.3137 4 12 4C8.68629 4 6 6.68629 6 10V15H18V10ZM12 21C13.6569 21 15 19.6569 15 18H9C9 19.6569 10.3431 21 12 21Z" fill="currentColor"/>
  </svg>
);

export const ChevronRightIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M9.29289 5.29289C9.68342 4.90237 10.3166 4.90237 10.7071 5.29289L16.7071 11.2929C17.0976 11.6834 17.0976 12.3166 16.7071 12.7071L10.7071 18.7071C10.3166 19.0976 9.68342 19.0976 9.29289 18.7071C8.90237 18.3166 8.90237 17.6834 9.29289 17.2929L14.5858 12L9.29289 6.70711C8.90237 6.31658 8.90237 5.68342 9.29289 5.29289Z" fill="currentColor"/>
  </svg>
);

export const CheckIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M20.7071 5.29289C21.0976 5.68342 21.0976 6.31658 20.7071 6.70711L9.70711 17.7071C9.31658 18.0976 8.68342 18.0976 8.29289 17.7071L3.29289 12.7071C2.90237 12.3166 2.90237 11.6834 3.29289 11.2929C3.68342 10.9024 4.31658 10.9024 4.70711 11.2929L9 15.5858L19.2929 5.29289C19.6834 4.90237 20.3166 4.90237 20.7071 5.29289Z" fill="currentColor"/>
  </svg>
);

export const CloseIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z" fill="currentColor"/>
  </svg>
);

export const DownloadIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C12.5523 2 13 2.44772 13 3V14.5858L16.2929 11.2929C16.6834 10.9024 17.3166 10.9024 17.7071 11.2929C18.0976 11.6834 18.0976 12.3166 17.7071 12.7071L12.7071 17.7071C12.3166 18.0976 11.6834 18.0976 11.2929 17.7071L6.29289 12.7071C5.90237 12.3166 5.90237 11.6834 6.29289 11.2929C6.68342 10.9024 7.31658 10.9024 7.70711 11.2929L11 14.5858V3C11 2.44772 11.4477 2 12 2ZM4 20C4 19.4477 4.44772 19 5 19H19C19.5523 19 20 19.4477 20 20C20 20.5523 19.5523 21 19 21H5C4.44772 21 4 20.5523 4 20Z" fill="currentColor"/>
  </svg>
);

export const PlusIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 4C12.5523 4 13 4.44772 13 5V11H19C19.5523 11 20 11.4477 20 12C20 12.5523 19.5523 13 19 13H13V19C13 19.5523 12.5523 20 12 20C11.4477 20 11 19.5523 11 19V13H5C4.44772 13 4 12.5523 4 12C4 11.4477 4.44772 11 5 11H11V5C11 4.44772 11.4477 4 12 4Z" fill="currentColor"/>
  </svg>
);

export const MenuIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M3 6C3 5.44772 3.44772 5 4 5H20C20.5523 5 21 5.44772 21 6C21 6.55228 20.5523 7 20 7H4C3.44772 7 3 6.55228 3 6ZM3 12C3 11.4477 3.44772 11 4 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H4C3.44772 13 3 12.5523 3 12ZM4 17C3.44772 17 3 17.4477 3 18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18C21 17.4477 20.5523 17 20 17H4Z" fill="currentColor"/>
  </svg>
);

export const CopyIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M7.02442 4.02442C7.36017 3.68866 7.81555 3.5 8.29037 3.5H16.5C17.8807 3.5 19 4.61929 19 6V14.2096C19 14.6845 18.8113 15.1398 18.4756 15.4756C18.1398 15.8113 17.6845 16 17.2096 16H16.5V18C16.5 19.3807 15.3807 20.5 14 20.5H6C4.61929 20.5 3.5 19.3807 3.5 18V10C3.5 8.61929 4.61929 7.5 6 7.5H6.79037C6.79037 7.02518 6.97903 6.5698 7.31478 6.23405L7.02442 4.02442ZM17.2096 14.5C17.2868 14.5 17.3608 14.4693 17.4153 14.4148C17.4698 14.3602 17.5 14.2863 17.5 14.2096V6C17.5 5.44772 17.0523 5 16.5 5H8.29037C8.2137 5 8.13983 5.03066 8.08528 5.08521C8.03073 5.13976 8 5.21363 8 5.29037V7.5H14C15.3807 7.5 16.5 8.61929 16.5 10V14.5H17.2096ZM14 19C14.5523 19 15 18.5523 15 18V10C15 9.44772 14.5523 9 14 9H6C5.44772 9 5 9.44772 5 10V18C5 18.5523 5.44772 19 6 19H14Z" fill="currentColor"/>
  </svg>
);

export const SunIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fill="currentColor" d="M11 2H13V6H11V2Z"/>
    <path fill="currentColor" d="M11 18H13V22H11V18Z"/>
    <path fill="currentColor" d="M22 11V13H18V11H22Z"/>
    <path fill="currentColor" d="M6 11V13H2L2 11H6Z"/>
    <path fill="currentColor" d="M18.364 4.22183L19.7782 5.63604L16.9497 8.46447L15.5355 7.05025L18.364 4.22183Z"/>
    <path fill="currentColor" d="M7.05025 15.5355L8.46447 16.9497L5.63604 19.7782L4.22183 18.364L7.05025 15.5355Z"/>
    <path fill="currentColor" d="M19.7782 18.364L18.364 19.7782L15.5355 16.9497L16.9497 15.5355L19.7782 18.364Z"/>
    <path fill="currentColor" d="M8.46447 7.05025L7.05025 8.46447L4.22183 5.63604L5.63604 4.22183L8.46447 7.05025Z"/>
    <path fill="currentColor" d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"/>
  </svg>
);

export const MoonIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="4.68359 5 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fill="currentColor" d="M4.68359 10C4.68359 6.81598 7.43359 5 9.68359 5C10.2836 5 10.2669 5.16667 10.1836 5.25C9.43359 5.75 8.43359 7.75 9.93359 9.5C11.3965 11.2067 13.5372 10.3964 14.1836 9.75C14.4336 9.5 14.6836 9 14.6836 10C14.6836 12.25 12.8513 15 9.68359 15C7.68359 15 4.68359 13.3814 4.68359 10Z" />
  </svg>
);

export const SyncBuySellIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path d="M6 11V4L8.5 6.5L10 5L5 0L0 5L1.5 6.5L4 4V11H6Z" fill="var(--ds-buy)"/>
    <path d="M12 7V14L9.5 11.5L8 13L13 18L18 13L16.5 11.5L14 14V7H12Z" fill="var(--ds-sell)"/>
  </svg>
);

export const SyncSellBuyIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path d="M6 11V4L8.5 6.5L10 5L5 0L0 5L1.5 6.5L4 4V11H6Z" fill="var(--ds-sell)"/>
    <path d="M12 7V14L9.5 11.5L8 13L13 18L18 13L16.5 11.5L14 14V7H12Z" fill="var(--ds-buy)"/>
  </svg>
);

export const SyncProgressIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path d="M5.687 19.025L6.155 16.867C6.675 14.46 4.842 12.187 2.38 12.187H0.24C0.915 15.211 2.959 17.719 5.687 19.025Z" fill="url(#sync-progress-grad)"/>
    <path d="M6.626 19.416C7.68 19.794 8.816 20 10 20C14.771 20 18.762 16.658 19.76 12.187H13.232C10.29 12.187 7.747 14.239 7.124 17.115L6.626 19.416Z" fill="url(#sync-progress-grad)"/>
    <path d="M19.93 11.187C19.976 10.797 20 10.401 20 9.999C20 4.753 15.96 0.45 10.822 0.031L9.42 6.507C8.899 8.913 10.733 11.187 13.195 11.187H19.93Z" fill="url(#sync-progress-grad)"/>
    <path d="M9.805 0C4.372 0.104 0 4.541 0 9.999C0 10.401 0.024 10.797 0.07 11.187H2.342C5.284 11.187 7.828 9.134 8.451 6.259L9.805 0Z" fill="url(#sync-progress-grad)"/>
    <defs>
      <linearGradient id="sync-progress-grad" x1="18.5" y1="-35.6" x2="8.3" y2="23.4" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F4D5B1"/>
        <stop offset="1" stopColor="#FFD29F"/>
      </linearGradient>
    </defs>
  </svg>
);

export const SyncActiveIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path d="M4.444 1.678C6.089 0.584 8.022 0 10 0V2.988C8.616 2.988 7.262 3.396 6.111 4.162C4.96 4.928 4.063 6.017 3.533 7.291C3.003 8.564 2.864 9.966 3.135 11.318C3.405 12.671 4.071 13.913 5.05 14.888L2.929 17C1.53 15.607 0.578 13.833 0.192 11.901C-0.194 9.969 0.004 7.967 0.761 6.147C1.518 4.328 2.8 2.773 4.444 1.678Z" fill="url(#sync-active-grad)"/>
    <path d="M15.556 1.678C13.911 0.584 11.978 0 10 0V2.988C11.384 2.988 12.738 3.396 13.889 4.162C15.04 4.928 15.937 6.017 16.467 7.291C16.997 8.564 17.136 9.966 16.865 11.318C16.595 12.671 15.929 13.913 14.95 14.888L17.071 17C18.47 15.607 19.422 13.833 19.808 11.901C20.194 9.969 20.004 7.967 19.239 6.147C18.482 4.328 17.2 2.773 15.556 1.678Z" fill="url(#sync-active-grad)"/>
    <path d="M13 10C13 11.657 11.657 13 10 13C8.343 13 7 11.657 7 10C7 8.343 8.343 7 10 7C11.657 7 13 8.343 13 10Z" fill="currentColor"/>
    <path d="M9.707 11.707L6.707 14.707L5.293 13.293L8.293 10.293L9.707 11.707Z" fill="var(--ds-bg1)"/>
    <defs>
      <linearGradient id="sync-active-grad" x1="2.778" y1="16.597" x2="17.222" y2="16.597" gradientUnits="userSpaceOnUse">
        <stop stopColor="var(--ds-buy)"/>
        <stop offset="1" stopColor="var(--ds-sell)"/>
      </linearGradient>
    </defs>
  </svg>
);

export const SyncErrorIcon = ({ size = 16, className, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M3.929 3.929C7.834 0.023 14.166 0.024 18.071 3.929C21.976 7.834 21.976 14.166 18.071 18.071C14.166 21.976 7.834 21.976 3.929 18.071C0.024 14.166 0.023 7.834 3.929 3.929ZM11 9.585L8.879 7.465L7.465 8.879L9.585 11L7.465 13.121L8.879 14.536L11 12.414L13.121 14.536L14.536 13.121L12.414 11L14.536 8.879L13.121 7.465L11 9.585Z" fill="currentColor"/>
  </svg>
);
