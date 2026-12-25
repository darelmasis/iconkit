import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  JIconLight,
  JIconRegular,
  JIconThin,
  JackOLanternIconDefault,
  JackOLanternIconLight,
  JackOLanternIconRegular,
  JackOLanternIconThin,
  JarIconDefault,
  JarIconLight,
  JarIconRegular,
  JarIconThin,
  JarWheatIconDefault,
  JarWheatIconLight,
  JarWheatIconRegular,
  JarWheatIconThin,
  JeansIconDefault,
  JeansIconLight,
  JeansIconRegular,
  JeansIconThin,
  JeansStraightIconDefault,
  JeansStraightIconLight,
  JeansStraightIconRegular,
  JeansStraightIconThin,
  JediIconDefault,
  JediIconLight,
  JediIconRegular,
  JediIconThin,
  JetFighterUpIconDefault,
  JetFighterUpIconLight,
  JetFighterUpIconRegular,
  JetFighterUpIconThin,
  JointIconDefault,
  JointIconLight,
  JointIconRegular,
  JointIconThin,
  JoystickIconDefault,
  JoystickIconLight,
  JoystickIconRegular,
  JoystickIconThin,
  JugIconDefault,
  JugIconLight,
  JugIconRegular,
  JugIconThin,
  JugBottleIconDefault,
  JugBottleIconLight,
  JugBottleIconRegular,
  JugBottleIconThin,
  JugDetergentIconDefault,
  JugDetergentIconLight,
  JugDetergentIconRegular,
  JugDetergentIconThin,
} from "../../../icons/static/duotone/j.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const JVariants = {
  "light": JIconLight,
  "regular": JIconRegular,
  "thin": JIconThin,
};

export const JIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JVariants[variant as keyof typeof JVariants]
      ?? JVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JIcon instead. */
export { JIcon as J };

const JackOLanternVariants = {
  "default": JackOLanternIconDefault,
  "light": JackOLanternIconLight,
  "regular": JackOLanternIconRegular,
  "thin": JackOLanternIconThin,
};

export const JackOLanternIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JackOLanternVariants[variant as keyof typeof JackOLanternVariants]
      ?? JackOLanternVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JackOLanternIcon instead. */
export { JackOLanternIcon as JackOLantern };

const JarVariants = {
  "default": JarIconDefault,
  "light": JarIconLight,
  "regular": JarIconRegular,
  "thin": JarIconThin,
};

export const JarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JarVariants[variant as keyof typeof JarVariants]
      ?? JarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JarIcon instead. */
export { JarIcon as Jar };

const JarWheatVariants = {
  "default": JarWheatIconDefault,
  "light": JarWheatIconLight,
  "regular": JarWheatIconRegular,
  "thin": JarWheatIconThin,
};

export const JarWheatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JarWheatVariants[variant as keyof typeof JarWheatVariants]
      ?? JarWheatVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JarWheatIcon instead. */
export { JarWheatIcon as JarWheat };

const JeansVariants = {
  "default": JeansIconDefault,
  "light": JeansIconLight,
  "regular": JeansIconRegular,
  "thin": JeansIconThin,
};

export const JeansIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JeansVariants[variant as keyof typeof JeansVariants]
      ?? JeansVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JeansIcon instead. */
export { JeansIcon as Jeans };

const JeansStraightVariants = {
  "default": JeansStraightIconDefault,
  "light": JeansStraightIconLight,
  "regular": JeansStraightIconRegular,
  "thin": JeansStraightIconThin,
};

export const JeansStraightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JeansStraightVariants[variant as keyof typeof JeansStraightVariants]
      ?? JeansStraightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JeansStraightIcon instead. */
export { JeansStraightIcon as JeansStraight };

const JediVariants = {
  "default": JediIconDefault,
  "light": JediIconLight,
  "regular": JediIconRegular,
  "thin": JediIconThin,
};

export const JediIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JediVariants[variant as keyof typeof JediVariants]
      ?? JediVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JediIcon instead. */
export { JediIcon as Jedi };

const JetFighterUpVariants = {
  "default": JetFighterUpIconDefault,
  "light": JetFighterUpIconLight,
  "regular": JetFighterUpIconRegular,
  "thin": JetFighterUpIconThin,
};

export const JetFighterUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JetFighterUpVariants[variant as keyof typeof JetFighterUpVariants]
      ?? JetFighterUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JetFighterUpIcon instead. */
export { JetFighterUpIcon as JetFighterUp };

const JointVariants = {
  "default": JointIconDefault,
  "light": JointIconLight,
  "regular": JointIconRegular,
  "thin": JointIconThin,
};

export const JointIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JointVariants[variant as keyof typeof JointVariants]
      ?? JointVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JointIcon instead. */
export { JointIcon as Joint };

const JoystickVariants = {
  "default": JoystickIconDefault,
  "light": JoystickIconLight,
  "regular": JoystickIconRegular,
  "thin": JoystickIconThin,
};

export const JoystickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JoystickVariants[variant as keyof typeof JoystickVariants]
      ?? JoystickVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JoystickIcon instead. */
export { JoystickIcon as Joystick };

const JugVariants = {
  "default": JugIconDefault,
  "light": JugIconLight,
  "regular": JugIconRegular,
  "thin": JugIconThin,
};

export const JugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JugVariants[variant as keyof typeof JugVariants]
      ?? JugVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JugIcon instead. */
export { JugIcon as Jug };

const JugBottleVariants = {
  "default": JugBottleIconDefault,
  "light": JugBottleIconLight,
  "regular": JugBottleIconRegular,
  "thin": JugBottleIconThin,
};

export const JugBottleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JugBottleVariants[variant as keyof typeof JugBottleVariants]
      ?? JugBottleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JugBottleIcon instead. */
export { JugBottleIcon as JugBottle };

const JugDetergentVariants = {
  "default": JugDetergentIconDefault,
  "light": JugDetergentIconLight,
  "regular": JugDetergentIconRegular,
  "thin": JugDetergentIconThin,
};

export const JugDetergentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = JugDetergentVariants[variant as keyof typeof JugDetergentVariants]
      ?? JugDetergentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use JugDetergentIcon instead. */
export { JugDetergentIcon as JugDetergent };
