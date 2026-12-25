import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PassportIconLight as PassportIconLightClassic, PassportIconRegular as PassportIconRegularClassic, PassportIconSolid as PassportIconSolidClassic, PassportIconThin as PassportIconThinClassic } from "../static/classic/p.js";
import { PassportIconDefault as PassportIconDefaultDuotone, PassportIconLight as PassportIconLightDuotone, PassportIconRegular as PassportIconRegularDuotone, PassportIconThin as PassportIconThinDuotone } from "../static/duotone/p.js";
import { PassportIconLight as PassportIconLightSharp, PassportIconRegular as PassportIconRegularSharp, PassportIconSolid as PassportIconSolidSharp, PassportIconThin as PassportIconThinSharp } from "../static/sharp/p.js";
import { PassportIconLight as PassportIconLightSharpDuotone, PassportIconRegular as PassportIconRegularSharpDuotone, PassportIconSolid as PassportIconSolidSharpDuotone, PassportIconThin as PassportIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PassportIconLightClassic,
    "regular": PassportIconRegularClassic,
    "solid": PassportIconSolidClassic,
    "thin": PassportIconThinClassic,
  },
  "duotone": {
    "default": PassportIconDefaultDuotone,
    "light": PassportIconLightDuotone,
    "regular": PassportIconRegularDuotone,
    "thin": PassportIconThinDuotone,
  },
  "sharp": {
    "light": PassportIconLightSharp,
    "regular": PassportIconRegularSharp,
    "solid": PassportIconSolidSharp,
    "thin": PassportIconThinSharp,
  },
  "sharp-duotone": {
    "light": PassportIconLightSharpDuotone,
    "regular": PassportIconRegularSharpDuotone,
    "solid": PassportIconSolidSharpDuotone,
    "thin": PassportIconThinSharpDuotone,
  },
};

export const PassportIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
