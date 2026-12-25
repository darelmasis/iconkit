import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OctagonEqualsIconLight as OctagonEqualsIconLightClassic, OctagonEqualsIconRegular as OctagonEqualsIconRegularClassic, OctagonEqualsIconSolid as OctagonEqualsIconSolidClassic, OctagonEqualsIconThin as OctagonEqualsIconThinClassic } from "../static/classic/o.js";
import { OctagonEqualsIconDefault as OctagonEqualsIconDefaultDuotone, OctagonEqualsIconLight as OctagonEqualsIconLightDuotone, OctagonEqualsIconRegular as OctagonEqualsIconRegularDuotone, OctagonEqualsIconThin as OctagonEqualsIconThinDuotone } from "../static/duotone/o.js";
import { OctagonEqualsIconLight as OctagonEqualsIconLightSharp, OctagonEqualsIconRegular as OctagonEqualsIconRegularSharp, OctagonEqualsIconSolid as OctagonEqualsIconSolidSharp, OctagonEqualsIconThin as OctagonEqualsIconThinSharp } from "../static/sharp/o.js";
import { OctagonEqualsIconLight as OctagonEqualsIconLightSharpDuotone, OctagonEqualsIconRegular as OctagonEqualsIconRegularSharpDuotone, OctagonEqualsIconSolid as OctagonEqualsIconSolidSharpDuotone, OctagonEqualsIconThin as OctagonEqualsIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OctagonEqualsIconLightClassic,
    "regular": OctagonEqualsIconRegularClassic,
    "solid": OctagonEqualsIconSolidClassic,
    "thin": OctagonEqualsIconThinClassic,
  },
  "duotone": {
    "default": OctagonEqualsIconDefaultDuotone,
    "light": OctagonEqualsIconLightDuotone,
    "regular": OctagonEqualsIconRegularDuotone,
    "thin": OctagonEqualsIconThinDuotone,
  },
  "sharp": {
    "light": OctagonEqualsIconLightSharp,
    "regular": OctagonEqualsIconRegularSharp,
    "solid": OctagonEqualsIconSolidSharp,
    "thin": OctagonEqualsIconThinSharp,
  },
  "sharp-duotone": {
    "light": OctagonEqualsIconLightSharpDuotone,
    "regular": OctagonEqualsIconRegularSharpDuotone,
    "solid": OctagonEqualsIconSolidSharpDuotone,
    "thin": OctagonEqualsIconThinSharpDuotone,
  },
};

export const OctagonEqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
