import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KIconLight,
  KIconRegular,
  KIconThin,
  KaabaIconDefault,
  KaabaIconLight,
  KaabaIconRegular,
  KaabaIconThin,
  KayakIconDefault,
  KayakIconLight,
  KayakIconRegular,
  KayakIconThin,
  KazooIconDefault,
  KazooIconLight,
  KazooIconRegular,
  KazooIconThin,
  KerningIconDefault,
  KerningIconLight,
  KerningIconRegular,
  KerningIconThin,
  KettlebellIconDefault,
  KettlebellIconLight,
  KettlebellIconRegular,
  KettlebellIconThin,
  KeyIconDefault,
  KeyIconLight,
  KeyIconRegular,
  KeyIconThin,
  KeySkeletonIconDefault,
  KeySkeletonIconLight,
  KeySkeletonIconRegular,
  KeySkeletonIconThin,
  KeySkeletonLeftRightIconDefault,
  KeySkeletonLeftRightIconLight,
  KeySkeletonLeftRightIconRegular,
  KeySkeletonLeftRightIconThin,
  KeyboardIconDefault,
  KeyboardIconLight,
  KeyboardIconRegular,
  KeyboardIconThin,
  KeyboardBrightnessIconDefault,
  KeyboardBrightnessIconLight,
  KeyboardBrightnessIconRegular,
  KeyboardBrightnessIconThin,
  KeyboardBrightnessLowIconDefault,
  KeyboardBrightnessLowIconLight,
  KeyboardBrightnessLowIconRegular,
  KeyboardBrightnessLowIconThin,
  KeyboardDownIconDefault,
  KeyboardDownIconLight,
  KeyboardDownIconRegular,
  KeyboardDownIconThin,
  KeyboardLeftIconDefault,
  KeyboardLeftIconLight,
  KeyboardLeftIconRegular,
  KeyboardLeftIconThin,
  KeynoteIconDefault,
  KeynoteIconLight,
  KeynoteIconRegular,
  KeynoteIconThin,
  KhandaIconDefault,
  KhandaIconLight,
  KhandaIconRegular,
  KhandaIconThin,
  KidneysIconDefault,
  KidneysIconLight,
  KidneysIconRegular,
  KidneysIconThin,
  KipSignIconDefault,
  KipSignIconLight,
  KipSignIconRegular,
  KipSignIconThin,
  KitchenSetIconDefault,
  KitchenSetIconLight,
  KitchenSetIconRegular,
  KitchenSetIconThin,
  KiteIconDefault,
  KiteIconLight,
  KiteIconRegular,
  KiteIconThin,
  KiwiBirdIconDefault,
  KiwiBirdIconLight,
  KiwiBirdIconRegular,
  KiwiBirdIconThin,
  KiwiFruitIconDefault,
  KiwiFruitIconLight,
  KiwiFruitIconRegular,
  KiwiFruitIconThin,
  KnifeIconDefault,
  KnifeIconLight,
  KnifeIconRegular,
  KnifeIconThin,
  KnifeKitchenIconDefault,
  KnifeKitchenIconLight,
  KnifeKitchenIconRegular,
  KnifeKitchenIconThin,
  KrwIconDefault,
  KrwIconLight,
  KrwIconRegular,
  KrwIconThin,
} from "../../../icons/static/duotone/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KVariants = {
  "light": KIconLight,
  "regular": KIconRegular,
  "thin": KIconThin,
};

export const KIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KVariants[variant as keyof typeof KVariants]
      ?? KVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KIcon instead. */
export { KIcon as K };

const KaabaVariants = {
  "default": KaabaIconDefault,
  "light": KaabaIconLight,
  "regular": KaabaIconRegular,
  "thin": KaabaIconThin,
};

export const KaabaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KaabaVariants[variant as keyof typeof KaabaVariants]
      ?? KaabaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KaabaIcon instead. */
export { KaabaIcon as Kaaba };

const KayakVariants = {
  "default": KayakIconDefault,
  "light": KayakIconLight,
  "regular": KayakIconRegular,
  "thin": KayakIconThin,
};

export const KayakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KayakVariants[variant as keyof typeof KayakVariants]
      ?? KayakVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KayakIcon instead. */
export { KayakIcon as Kayak };

const KazooVariants = {
  "default": KazooIconDefault,
  "light": KazooIconLight,
  "regular": KazooIconRegular,
  "thin": KazooIconThin,
};

export const KazooIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KazooVariants[variant as keyof typeof KazooVariants]
      ?? KazooVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KazooIcon instead. */
export { KazooIcon as Kazoo };

const KerningVariants = {
  "default": KerningIconDefault,
  "light": KerningIconLight,
  "regular": KerningIconRegular,
  "thin": KerningIconThin,
};

export const KerningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KerningVariants[variant as keyof typeof KerningVariants]
      ?? KerningVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KerningIcon instead. */
export { KerningIcon as Kerning };

const KettlebellVariants = {
  "default": KettlebellIconDefault,
  "light": KettlebellIconLight,
  "regular": KettlebellIconRegular,
  "thin": KettlebellIconThin,
};

export const KettlebellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KettlebellVariants[variant as keyof typeof KettlebellVariants]
      ?? KettlebellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KettlebellIcon instead. */
export { KettlebellIcon as Kettlebell };

const KeyVariants = {
  "default": KeyIconDefault,
  "light": KeyIconLight,
  "regular": KeyIconRegular,
  "thin": KeyIconThin,
};

export const KeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyVariants[variant as keyof typeof KeyVariants]
      ?? KeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyIcon instead. */
export { KeyIcon as Key };

const KeySkeletonVariants = {
  "default": KeySkeletonIconDefault,
  "light": KeySkeletonIconLight,
  "regular": KeySkeletonIconRegular,
  "thin": KeySkeletonIconThin,
};

export const KeySkeletonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeySkeletonVariants[variant as keyof typeof KeySkeletonVariants]
      ?? KeySkeletonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeySkeletonIcon instead. */
export { KeySkeletonIcon as KeySkeleton };

const KeySkeletonLeftRightVariants = {
  "default": KeySkeletonLeftRightIconDefault,
  "light": KeySkeletonLeftRightIconLight,
  "regular": KeySkeletonLeftRightIconRegular,
  "thin": KeySkeletonLeftRightIconThin,
};

export const KeySkeletonLeftRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeySkeletonLeftRightVariants[variant as keyof typeof KeySkeletonLeftRightVariants]
      ?? KeySkeletonLeftRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeySkeletonLeftRightIcon instead. */
export { KeySkeletonLeftRightIcon as KeySkeletonLeftRight };

const KeyboardVariants = {
  "default": KeyboardIconDefault,
  "light": KeyboardIconLight,
  "regular": KeyboardIconRegular,
  "thin": KeyboardIconThin,
};

export const KeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyboardVariants[variant as keyof typeof KeyboardVariants]
      ?? KeyboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyboardIcon instead. */
export { KeyboardIcon as Keyboard };

const KeyboardBrightnessVariants = {
  "default": KeyboardBrightnessIconDefault,
  "light": KeyboardBrightnessIconLight,
  "regular": KeyboardBrightnessIconRegular,
  "thin": KeyboardBrightnessIconThin,
};

export const KeyboardBrightnessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyboardBrightnessVariants[variant as keyof typeof KeyboardBrightnessVariants]
      ?? KeyboardBrightnessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyboardBrightnessIcon instead. */
export { KeyboardBrightnessIcon as KeyboardBrightness };

const KeyboardBrightnessLowVariants = {
  "default": KeyboardBrightnessLowIconDefault,
  "light": KeyboardBrightnessLowIconLight,
  "regular": KeyboardBrightnessLowIconRegular,
  "thin": KeyboardBrightnessLowIconThin,
};

export const KeyboardBrightnessLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyboardBrightnessLowVariants[variant as keyof typeof KeyboardBrightnessLowVariants]
      ?? KeyboardBrightnessLowVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyboardBrightnessLowIcon instead. */
export { KeyboardBrightnessLowIcon as KeyboardBrightnessLow };

const KeyboardDownVariants = {
  "default": KeyboardDownIconDefault,
  "light": KeyboardDownIconLight,
  "regular": KeyboardDownIconRegular,
  "thin": KeyboardDownIconThin,
};

export const KeyboardDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyboardDownVariants[variant as keyof typeof KeyboardDownVariants]
      ?? KeyboardDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyboardDownIcon instead. */
export { KeyboardDownIcon as KeyboardDown };

const KeyboardLeftVariants = {
  "default": KeyboardLeftIconDefault,
  "light": KeyboardLeftIconLight,
  "regular": KeyboardLeftIconRegular,
  "thin": KeyboardLeftIconThin,
};

export const KeyboardLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyboardLeftVariants[variant as keyof typeof KeyboardLeftVariants]
      ?? KeyboardLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyboardLeftIcon instead. */
export { KeyboardLeftIcon as KeyboardLeft };

const KeynoteVariants = {
  "default": KeynoteIconDefault,
  "light": KeynoteIconLight,
  "regular": KeynoteIconRegular,
  "thin": KeynoteIconThin,
};

export const KeynoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeynoteVariants[variant as keyof typeof KeynoteVariants]
      ?? KeynoteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeynoteIcon instead. */
export { KeynoteIcon as Keynote };

const KhandaVariants = {
  "default": KhandaIconDefault,
  "light": KhandaIconLight,
  "regular": KhandaIconRegular,
  "thin": KhandaIconThin,
};

export const KhandaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KhandaVariants[variant as keyof typeof KhandaVariants]
      ?? KhandaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KhandaIcon instead. */
export { KhandaIcon as Khanda };

const KidneysVariants = {
  "default": KidneysIconDefault,
  "light": KidneysIconLight,
  "regular": KidneysIconRegular,
  "thin": KidneysIconThin,
};

export const KidneysIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KidneysVariants[variant as keyof typeof KidneysVariants]
      ?? KidneysVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KidneysIcon instead. */
export { KidneysIcon as Kidneys };

const KipSignVariants = {
  "default": KipSignIconDefault,
  "light": KipSignIconLight,
  "regular": KipSignIconRegular,
  "thin": KipSignIconThin,
};

export const KipSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KipSignVariants[variant as keyof typeof KipSignVariants]
      ?? KipSignVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KipSignIcon instead. */
export { KipSignIcon as KipSign };

const KitchenSetVariants = {
  "default": KitchenSetIconDefault,
  "light": KitchenSetIconLight,
  "regular": KitchenSetIconRegular,
  "thin": KitchenSetIconThin,
};

export const KitchenSetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KitchenSetVariants[variant as keyof typeof KitchenSetVariants]
      ?? KitchenSetVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KitchenSetIcon instead. */
export { KitchenSetIcon as KitchenSet };

const KiteVariants = {
  "default": KiteIconDefault,
  "light": KiteIconLight,
  "regular": KiteIconRegular,
  "thin": KiteIconThin,
};

export const KiteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KiteVariants[variant as keyof typeof KiteVariants]
      ?? KiteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KiteIcon instead. */
export { KiteIcon as Kite };

const KiwiBirdVariants = {
  "default": KiwiBirdIconDefault,
  "light": KiwiBirdIconLight,
  "regular": KiwiBirdIconRegular,
  "thin": KiwiBirdIconThin,
};

export const KiwiBirdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KiwiBirdVariants[variant as keyof typeof KiwiBirdVariants]
      ?? KiwiBirdVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KiwiBirdIcon instead. */
export { KiwiBirdIcon as KiwiBird };

const KiwiFruitVariants = {
  "default": KiwiFruitIconDefault,
  "light": KiwiFruitIconLight,
  "regular": KiwiFruitIconRegular,
  "thin": KiwiFruitIconThin,
};

export const KiwiFruitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KiwiFruitVariants[variant as keyof typeof KiwiFruitVariants]
      ?? KiwiFruitVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KiwiFruitIcon instead. */
export { KiwiFruitIcon as KiwiFruit };

const KnifeVariants = {
  "default": KnifeIconDefault,
  "light": KnifeIconLight,
  "regular": KnifeIconRegular,
  "thin": KnifeIconThin,
};

export const KnifeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KnifeVariants[variant as keyof typeof KnifeVariants]
      ?? KnifeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KnifeIcon instead. */
export { KnifeIcon as Knife };

const KnifeKitchenVariants = {
  "default": KnifeKitchenIconDefault,
  "light": KnifeKitchenIconLight,
  "regular": KnifeKitchenIconRegular,
  "thin": KnifeKitchenIconThin,
};

export const KnifeKitchenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KnifeKitchenVariants[variant as keyof typeof KnifeKitchenVariants]
      ?? KnifeKitchenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KnifeKitchenIcon instead. */
export { KnifeKitchenIcon as KnifeKitchen };

const KrwVariants = {
  "default": KrwIconDefault,
  "light": KrwIconLight,
  "regular": KrwIconRegular,
  "thin": KrwIconThin,
};

export const KrwIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KrwVariants[variant as keyof typeof KrwVariants]
      ?? KrwVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KrwIcon instead. */
export { KrwIcon as Krw };
