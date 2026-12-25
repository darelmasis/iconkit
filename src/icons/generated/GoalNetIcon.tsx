import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GoalNetIconLight as GoalNetIconLightClassic, GoalNetIconRegular as GoalNetIconRegularClassic, GoalNetIconSolid as GoalNetIconSolidClassic, GoalNetIconThin as GoalNetIconThinClassic } from "../static/classic/g.js";
import { GoalNetIconDefault as GoalNetIconDefaultDuotone, GoalNetIconLight as GoalNetIconLightDuotone, GoalNetIconRegular as GoalNetIconRegularDuotone, GoalNetIconThin as GoalNetIconThinDuotone } from "../static/duotone/g.js";
import { GoalNetIconLight as GoalNetIconLightSharp, GoalNetIconRegular as GoalNetIconRegularSharp, GoalNetIconSolid as GoalNetIconSolidSharp, GoalNetIconThin as GoalNetIconThinSharp } from "../static/sharp/g.js";
import { GoalNetIconLight as GoalNetIconLightSharpDuotone, GoalNetIconRegular as GoalNetIconRegularSharpDuotone, GoalNetIconSolid as GoalNetIconSolidSharpDuotone, GoalNetIconThin as GoalNetIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GoalNetIconLightClassic,
    "regular": GoalNetIconRegularClassic,
    "solid": GoalNetIconSolidClassic,
    "thin": GoalNetIconThinClassic,
  },
  "duotone": {
    "default": GoalNetIconDefaultDuotone,
    "light": GoalNetIconLightDuotone,
    "regular": GoalNetIconRegularDuotone,
    "thin": GoalNetIconThinDuotone,
  },
  "sharp": {
    "light": GoalNetIconLightSharp,
    "regular": GoalNetIconRegularSharp,
    "solid": GoalNetIconSolidSharp,
    "thin": GoalNetIconThinSharp,
  },
  "sharp-duotone": {
    "light": GoalNetIconLightSharpDuotone,
    "regular": GoalNetIconRegularSharpDuotone,
    "solid": GoalNetIconSolidSharpDuotone,
    "thin": GoalNetIconThinSharpDuotone,
  },
};

export const GoalNetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
