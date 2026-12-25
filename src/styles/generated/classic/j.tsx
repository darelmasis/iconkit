import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  JIconLight,
  JIconRegular,
  JIconSolid,
  JIconThin,
  JackOLanternIconLight,
  JackOLanternIconRegular,
  JackOLanternIconSolid,
  JackOLanternIconThin,
  JarIconLight,
  JarIconRegular,
  JarIconSolid,
  JarIconThin,
  JarWheatIconLight,
  JarWheatIconRegular,
  JarWheatIconSolid,
  JarWheatIconThin,
  JeansIconLight,
  JeansIconRegular,
  JeansIconSolid,
  JeansIconThin,
  JeansStraightIconLight,
  JeansStraightIconRegular,
  JeansStraightIconSolid,
  JeansStraightIconThin,
  JediIconLight,
  JediIconRegular,
  JediIconSolid,
  JediIconThin,
  JetFighterUpIconLight,
  JetFighterUpIconRegular,
  JetFighterUpIconSolid,
  JetFighterUpIconThin,
  JointIconLight,
  JointIconRegular,
  JointIconSolid,
  JointIconThin,
  JoystickIconLight,
  JoystickIconRegular,
  JoystickIconSolid,
  JoystickIconThin,
  JugIconLight,
  JugIconRegular,
  JugIconSolid,
  JugIconThin,
  JugBottleIconLight,
  JugBottleIconRegular,
  JugBottleIconSolid,
  JugBottleIconThin,
  JugDetergentIconLight,
  JugDetergentIconRegular,
  JugDetergentIconSolid,
  JugDetergentIconThin,
} from "../../../icons/static/classic/j.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const JVariants = {
  "light": JIconLight,
  "regular": JIconRegular,
  "solid": JIconSolid,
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
  "light": JackOLanternIconLight,
  "regular": JackOLanternIconRegular,
  "solid": JackOLanternIconSolid,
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
  "light": JarIconLight,
  "regular": JarIconRegular,
  "solid": JarIconSolid,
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
  "light": JarWheatIconLight,
  "regular": JarWheatIconRegular,
  "solid": JarWheatIconSolid,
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
  "light": JeansIconLight,
  "regular": JeansIconRegular,
  "solid": JeansIconSolid,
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
  "light": JeansStraightIconLight,
  "regular": JeansStraightIconRegular,
  "solid": JeansStraightIconSolid,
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
  "light": JediIconLight,
  "regular": JediIconRegular,
  "solid": JediIconSolid,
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
  "light": JetFighterUpIconLight,
  "regular": JetFighterUpIconRegular,
  "solid": JetFighterUpIconSolid,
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
  "light": JointIconLight,
  "regular": JointIconRegular,
  "solid": JointIconSolid,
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
  "light": JoystickIconLight,
  "regular": JoystickIconRegular,
  "solid": JoystickIconSolid,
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
  "light": JugIconLight,
  "regular": JugIconRegular,
  "solid": JugIconSolid,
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
  "light": JugBottleIconLight,
  "regular": JugBottleIconRegular,
  "solid": JugBottleIconSolid,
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
  "light": JugDetergentIconLight,
  "regular": JugDetergentIconRegular,
  "solid": JugDetergentIconSolid,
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
