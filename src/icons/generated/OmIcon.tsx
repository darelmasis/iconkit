import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OmIconLight as OmIconLightClassic, OmIconRegular as OmIconRegularClassic, OmIconSolid as OmIconSolidClassic, OmIconThin as OmIconThinClassic } from "../static/classic/o.js";
import { OmIconDefault as OmIconDefaultDuotone, OmIconLight as OmIconLightDuotone, OmIconRegular as OmIconRegularDuotone, OmIconThin as OmIconThinDuotone } from "../static/duotone/o.js";
import { OmIconLight as OmIconLightSharp, OmIconRegular as OmIconRegularSharp, OmIconSolid as OmIconSolidSharp, OmIconThin as OmIconThinSharp } from "../static/sharp/o.js";
import { OmIconLight as OmIconLightSharpDuotone, OmIconRegular as OmIconRegularSharpDuotone, OmIconSolid as OmIconSolidSharpDuotone, OmIconThin as OmIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OmIconLightClassic,
    "regular": OmIconRegularClassic,
    "solid": OmIconSolidClassic,
    "thin": OmIconThinClassic,
  },
  "duotone": {
    "default": OmIconDefaultDuotone,
    "light": OmIconLightDuotone,
    "regular": OmIconRegularDuotone,
    "thin": OmIconThinDuotone,
  },
  "sharp": {
    "light": OmIconLightSharp,
    "regular": OmIconRegularSharp,
    "solid": OmIconSolidSharp,
    "thin": OmIconThinSharp,
  },
  "sharp-duotone": {
    "light": OmIconLightSharpDuotone,
    "regular": OmIconRegularSharpDuotone,
    "solid": OmIconSolidSharpDuotone,
    "thin": OmIconThinSharpDuotone,
  },
};

export const OmIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
