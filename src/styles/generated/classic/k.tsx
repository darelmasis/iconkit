import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KIconLight,
  KIconRegular,
  KIconSolid,
  KIconThin,
  KaabaIconLight,
  KaabaIconRegular,
  KaabaIconSolid,
  KaabaIconThin,
  KayakIconLight,
  KayakIconRegular,
  KayakIconSolid,
  KayakIconThin,
  KazooIconLight,
  KazooIconRegular,
  KazooIconSolid,
  KazooIconThin,
  KerningIconLight,
  KerningIconRegular,
  KerningIconSolid,
  KerningIconThin,
  KettlebellIconLight,
  KettlebellIconRegular,
  KettlebellIconSolid,
  KettlebellIconThin,
  KeyIconLight,
  KeyIconRegular,
  KeyIconSolid,
  KeyIconThin,
  KeySkeletonIconLight,
  KeySkeletonIconRegular,
  KeySkeletonIconSolid,
  KeySkeletonIconThin,
  KeySkeletonLeftRightIconLight,
  KeySkeletonLeftRightIconRegular,
  KeySkeletonLeftRightIconSolid,
  KeySkeletonLeftRightIconThin,
  KeyboardIconLight,
  KeyboardIconRegular,
  KeyboardIconSolid,
  KeyboardIconThin,
  KeyboardBrightnessIconLight,
  KeyboardBrightnessIconRegular,
  KeyboardBrightnessIconSolid,
  KeyboardBrightnessIconThin,
  KeyboardBrightnessLowIconLight,
  KeyboardBrightnessLowIconRegular,
  KeyboardBrightnessLowIconSolid,
  KeyboardBrightnessLowIconThin,
  KeyboardDownIconLight,
  KeyboardDownIconRegular,
  KeyboardDownIconSolid,
  KeyboardDownIconThin,
  KeyboardLeftIconLight,
  KeyboardLeftIconRegular,
  KeyboardLeftIconSolid,
  KeyboardLeftIconThin,
  KeynoteIconLight,
  KeynoteIconRegular,
  KeynoteIconSolid,
  KeynoteIconThin,
  KhandaIconLight,
  KhandaIconRegular,
  KhandaIconSolid,
  KhandaIconThin,
  KidneysIconLight,
  KidneysIconRegular,
  KidneysIconSolid,
  KidneysIconThin,
  KipSignIconLight,
  KipSignIconRegular,
  KipSignIconSolid,
  KipSignIconThin,
  KitchenSetIconLight,
  KitchenSetIconRegular,
  KitchenSetIconSolid,
  KitchenSetIconThin,
  KiteIconLight,
  KiteIconRegular,
  KiteIconSolid,
  KiteIconThin,
  KiwiBirdIconLight,
  KiwiBirdIconRegular,
  KiwiBirdIconSolid,
  KiwiBirdIconThin,
  KiwiFruitIconLight,
  KiwiFruitIconRegular,
  KiwiFruitIconSolid,
  KiwiFruitIconThin,
  KnifeIconLight,
  KnifeIconRegular,
  KnifeIconSolid,
  KnifeIconThin,
  KnifeKitchenIconLight,
  KnifeKitchenIconRegular,
  KnifeKitchenIconSolid,
  KnifeKitchenIconThin,
  KrwIconLight,
  KrwIconRegular,
  KrwIconSolid,
  KrwIconThin,
} from "../../../icons/static/classic/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KVariants = {
  "light": KIconLight,
  "regular": KIconRegular,
  "solid": KIconSolid,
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
  "light": KaabaIconLight,
  "regular": KaabaIconRegular,
  "solid": KaabaIconSolid,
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
  "light": KayakIconLight,
  "regular": KayakIconRegular,
  "solid": KayakIconSolid,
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
  "light": KazooIconLight,
  "regular": KazooIconRegular,
  "solid": KazooIconSolid,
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
  "light": KerningIconLight,
  "regular": KerningIconRegular,
  "solid": KerningIconSolid,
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
  "light": KettlebellIconLight,
  "regular": KettlebellIconRegular,
  "solid": KettlebellIconSolid,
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
  "light": KeyIconLight,
  "regular": KeyIconRegular,
  "solid": KeyIconSolid,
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
  "light": KeySkeletonIconLight,
  "regular": KeySkeletonIconRegular,
  "solid": KeySkeletonIconSolid,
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
  "light": KeySkeletonLeftRightIconLight,
  "regular": KeySkeletonLeftRightIconRegular,
  "solid": KeySkeletonLeftRightIconSolid,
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
  "light": KeyboardIconLight,
  "regular": KeyboardIconRegular,
  "solid": KeyboardIconSolid,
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
  "light": KeyboardBrightnessIconLight,
  "regular": KeyboardBrightnessIconRegular,
  "solid": KeyboardBrightnessIconSolid,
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
  "light": KeyboardBrightnessLowIconLight,
  "regular": KeyboardBrightnessLowIconRegular,
  "solid": KeyboardBrightnessLowIconSolid,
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
  "light": KeyboardDownIconLight,
  "regular": KeyboardDownIconRegular,
  "solid": KeyboardDownIconSolid,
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
  "light": KeyboardLeftIconLight,
  "regular": KeyboardLeftIconRegular,
  "solid": KeyboardLeftIconSolid,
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
  "light": KeynoteIconLight,
  "regular": KeynoteIconRegular,
  "solid": KeynoteIconSolid,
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
  "light": KhandaIconLight,
  "regular": KhandaIconRegular,
  "solid": KhandaIconSolid,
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
  "light": KidneysIconLight,
  "regular": KidneysIconRegular,
  "solid": KidneysIconSolid,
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
  "light": KipSignIconLight,
  "regular": KipSignIconRegular,
  "solid": KipSignIconSolid,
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
  "light": KitchenSetIconLight,
  "regular": KitchenSetIconRegular,
  "solid": KitchenSetIconSolid,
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
  "light": KiteIconLight,
  "regular": KiteIconRegular,
  "solid": KiteIconSolid,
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
  "light": KiwiBirdIconLight,
  "regular": KiwiBirdIconRegular,
  "solid": KiwiBirdIconSolid,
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
  "light": KiwiFruitIconLight,
  "regular": KiwiFruitIconRegular,
  "solid": KiwiFruitIconSolid,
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
  "light": KnifeIconLight,
  "regular": KnifeIconRegular,
  "solid": KnifeIconSolid,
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
  "light": KnifeKitchenIconLight,
  "regular": KnifeKitchenIconRegular,
  "solid": KnifeKitchenIconSolid,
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
  "light": KrwIconLight,
  "regular": KrwIconRegular,
  "solid": KrwIconSolid,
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
