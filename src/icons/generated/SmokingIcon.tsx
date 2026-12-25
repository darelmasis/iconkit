import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SmokingIconLight as SmokingIconLightClassic, SmokingIconRegular as SmokingIconRegularClassic, SmokingIconSolid as SmokingIconSolidClassic, SmokingIconThin as SmokingIconThinClassic } from "../static/classic/s.js";
import { SmokingIconDefault as SmokingIconDefaultDuotone, SmokingIconLight as SmokingIconLightDuotone, SmokingIconRegular as SmokingIconRegularDuotone, SmokingIconThin as SmokingIconThinDuotone } from "../static/duotone/s.js";
import { SmokingIconLight as SmokingIconLightSharp, SmokingIconRegular as SmokingIconRegularSharp, SmokingIconSolid as SmokingIconSolidSharp, SmokingIconThin as SmokingIconThinSharp } from "../static/sharp/s.js";
import { SmokingIconLight as SmokingIconLightSharpDuotone, SmokingIconRegular as SmokingIconRegularSharpDuotone, SmokingIconSolid as SmokingIconSolidSharpDuotone, SmokingIconThin as SmokingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SmokingIconLightClassic,
    "regular": SmokingIconRegularClassic,
    "solid": SmokingIconSolidClassic,
    "thin": SmokingIconThinClassic,
  },
  "duotone": {
    "default": SmokingIconDefaultDuotone,
    "light": SmokingIconLightDuotone,
    "regular": SmokingIconRegularDuotone,
    "thin": SmokingIconThinDuotone,
  },
  "sharp": {
    "light": SmokingIconLightSharp,
    "regular": SmokingIconRegularSharp,
    "solid": SmokingIconSolidSharp,
    "thin": SmokingIconThinSharp,
  },
  "sharp-duotone": {
    "light": SmokingIconLightSharpDuotone,
    "regular": SmokingIconRegularSharpDuotone,
    "solid": SmokingIconSolidSharpDuotone,
    "thin": SmokingIconThinSharpDuotone,
  },
};

export const SmokingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
