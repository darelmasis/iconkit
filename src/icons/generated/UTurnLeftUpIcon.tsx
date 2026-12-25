import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UTurnLeftUpIconLight as UTurnLeftUpIconLightClassic, UTurnLeftUpIconRegular as UTurnLeftUpIconRegularClassic, UTurnLeftUpIconSolid as UTurnLeftUpIconSolidClassic, UTurnLeftUpIconThin as UTurnLeftUpIconThinClassic } from "../static/classic/u.js";
import { UTurnLeftUpIconDefault as UTurnLeftUpIconDefaultDuotone, UTurnLeftUpIconLight as UTurnLeftUpIconLightDuotone, UTurnLeftUpIconRegular as UTurnLeftUpIconRegularDuotone, UTurnLeftUpIconThin as UTurnLeftUpIconThinDuotone } from "../static/duotone/u.js";
import { UTurnLeftUpIconLight as UTurnLeftUpIconLightSharp, UTurnLeftUpIconRegular as UTurnLeftUpIconRegularSharp, UTurnLeftUpIconSolid as UTurnLeftUpIconSolidSharp, UTurnLeftUpIconThin as UTurnLeftUpIconThinSharp } from "../static/sharp/u.js";
import { UTurnLeftUpIconLight as UTurnLeftUpIconLightSharpDuotone, UTurnLeftUpIconRegular as UTurnLeftUpIconRegularSharpDuotone, UTurnLeftUpIconSolid as UTurnLeftUpIconSolidSharpDuotone, UTurnLeftUpIconThin as UTurnLeftUpIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UTurnLeftUpIconLightClassic,
    "regular": UTurnLeftUpIconRegularClassic,
    "solid": UTurnLeftUpIconSolidClassic,
    "thin": UTurnLeftUpIconThinClassic,
  },
  "duotone": {
    "default": UTurnLeftUpIconDefaultDuotone,
    "light": UTurnLeftUpIconLightDuotone,
    "regular": UTurnLeftUpIconRegularDuotone,
    "thin": UTurnLeftUpIconThinDuotone,
  },
  "sharp": {
    "light": UTurnLeftUpIconLightSharp,
    "regular": UTurnLeftUpIconRegularSharp,
    "solid": UTurnLeftUpIconSolidSharp,
    "thin": UTurnLeftUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": UTurnLeftUpIconLightSharpDuotone,
    "regular": UTurnLeftUpIconRegularSharpDuotone,
    "solid": UTurnLeftUpIconSolidSharpDuotone,
    "thin": UTurnLeftUpIconThinSharpDuotone,
  },
};

export const UTurnLeftUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
