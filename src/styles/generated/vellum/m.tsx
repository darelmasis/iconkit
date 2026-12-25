import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MagicWandSparklesIconSolid,
  MagnifyingGlassIconSolid,
  MailboxFlagUpIconSolid,
  MapIconSolid,
  MicrophoneIconSolid,
  MicrophoneSlashIconSolid,
  MinusIconSolid,
  MobileIconSolid,
  MoneyBillWaveIconSolid,
  MoneyBillsIconSolid,
  MoonIconSolid,
  MugIconSolid,
  MugHotIconSolid,
  MushroomIconSolid,
  MusicIconSolid,
} from "../../../icons/static/vellum/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MagicWandSparklesVariants = {
  "solid": MagicWandSparklesIconSolid,
};

export const MagicWandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicWandSparklesVariants[variant as keyof typeof MagicWandSparklesVariants]
      ?? MagicWandSparklesVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicWandSparklesIcon instead. */
export { MagicWandSparklesIcon as MagicWandSparkles };

const MagnifyingGlassVariants = {
  "solid": MagnifyingGlassIconSolid,
};

export const MagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassVariants[variant as keyof typeof MagnifyingGlassVariants]
      ?? MagnifyingGlassVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassIcon instead. */
export { MagnifyingGlassIcon as MagnifyingGlass };

const MailboxFlagUpVariants = {
  "solid": MailboxFlagUpIconSolid,
};

export const MailboxFlagUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MailboxFlagUpVariants[variant as keyof typeof MailboxFlagUpVariants]
      ?? MailboxFlagUpVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MailboxFlagUpIcon instead. */
export { MailboxFlagUpIcon as MailboxFlagUp };

const MapVariants = {
  "solid": MapIconSolid,
};

export const MapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapVariants[variant as keyof typeof MapVariants]
      ?? MapVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapIcon instead. */
export { MapIcon as Map };

const MicrophoneVariants = {
  "solid": MicrophoneIconSolid,
};

export const MicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneVariants[variant as keyof typeof MicrophoneVariants]
      ?? MicrophoneVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneIcon instead. */
export { MicrophoneIcon as Microphone };

const MicrophoneSlashVariants = {
  "solid": MicrophoneSlashIconSolid,
};

export const MicrophoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneSlashVariants[variant as keyof typeof MicrophoneSlashVariants]
      ?? MicrophoneSlashVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneSlashIcon instead. */
export { MicrophoneSlashIcon as MicrophoneSlash };

const MinusVariants = {
  "solid": MinusIconSolid,
};

export const MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MinusVariants[variant as keyof typeof MinusVariants]
      ?? MinusVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MinusIcon instead. */
export { MinusIcon as Minus };

const MobileVariants = {
  "solid": MobileIconSolid,
};

export const MobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileVariants[variant as keyof typeof MobileVariants]
      ?? MobileVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileIcon instead. */
export { MobileIcon as Mobile };

const MoneyBillWaveVariants = {
  "solid": MoneyBillWaveIconSolid,
};

export const MoneyBillWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillWaveVariants[variant as keyof typeof MoneyBillWaveVariants]
      ?? MoneyBillWaveVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillWaveIcon instead. */
export { MoneyBillWaveIcon as MoneyBillWave };

const MoneyBillsVariants = {
  "solid": MoneyBillsIconSolid,
};

export const MoneyBillsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillsVariants[variant as keyof typeof MoneyBillsVariants]
      ?? MoneyBillsVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillsIcon instead. */
export { MoneyBillsIcon as MoneyBills };

const MoonVariants = {
  "solid": MoonIconSolid,
};

export const MoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonVariants[variant as keyof typeof MoonVariants]
      ?? MoonVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonIcon instead. */
export { MoonIcon as Moon };

const MugVariants = {
  "solid": MugIconSolid,
};

export const MugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugVariants[variant as keyof typeof MugVariants]
      ?? MugVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugIcon instead. */
export { MugIcon as Mug };

const MugHotVariants = {
  "solid": MugHotIconSolid,
};

export const MugHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugHotVariants[variant as keyof typeof MugHotVariants]
      ?? MugHotVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugHotIcon instead. */
export { MugHotIcon as MugHot };

const MushroomVariants = {
  "solid": MushroomIconSolid,
};

export const MushroomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MushroomVariants[variant as keyof typeof MushroomVariants]
      ?? MushroomVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MushroomIcon instead. */
export { MushroomIcon as Mushroom };

const MusicVariants = {
  "solid": MusicIconSolid,
};

export const MusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicVariants[variant as keyof typeof MusicVariants]
      ?? MusicVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicIcon instead. */
export { MusicIcon as Music };
