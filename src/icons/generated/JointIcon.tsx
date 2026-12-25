import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JointIconLight as JointIconLightClassic, JointIconRegular as JointIconRegularClassic, JointIconSolid as JointIconSolidClassic, JointIconThin as JointIconThinClassic } from "../static/classic/j.js";
import { JointIconDefault as JointIconDefaultDuotone, JointIconLight as JointIconLightDuotone, JointIconRegular as JointIconRegularDuotone, JointIconThin as JointIconThinDuotone } from "../static/duotone/j.js";
import { JointIconLight as JointIconLightSharp, JointIconRegular as JointIconRegularSharp, JointIconSolid as JointIconSolidSharp, JointIconThin as JointIconThinSharp } from "../static/sharp/j.js";
import { JointIconLight as JointIconLightSharpDuotone, JointIconRegular as JointIconRegularSharpDuotone, JointIconSolid as JointIconSolidSharpDuotone, JointIconThin as JointIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JointIconLightClassic,
    "regular": JointIconRegularClassic,
    "solid": JointIconSolidClassic,
    "thin": JointIconThinClassic,
  },
  "duotone": {
    "default": JointIconDefaultDuotone,
    "light": JointIconLightDuotone,
    "regular": JointIconRegularDuotone,
    "thin": JointIconThinDuotone,
  },
  "sharp": {
    "light": JointIconLightSharp,
    "regular": JointIconRegularSharp,
    "solid": JointIconSolidSharp,
    "thin": JointIconThinSharp,
  },
  "sharp-duotone": {
    "light": JointIconLightSharpDuotone,
    "regular": JointIconRegularSharpDuotone,
    "solid": JointIconSolidSharpDuotone,
    "thin": JointIconThinSharpDuotone,
  },
};

export const JointIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
