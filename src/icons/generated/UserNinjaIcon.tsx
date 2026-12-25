import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserNinjaIconLight as UserNinjaIconLightClassic, UserNinjaIconRegular as UserNinjaIconRegularClassic, UserNinjaIconSolid as UserNinjaIconSolidClassic, UserNinjaIconThin as UserNinjaIconThinClassic } from "../static/classic/u.js";
import { UserNinjaIconDefault as UserNinjaIconDefaultDuotone, UserNinjaIconLight as UserNinjaIconLightDuotone, UserNinjaIconRegular as UserNinjaIconRegularDuotone, UserNinjaIconThin as UserNinjaIconThinDuotone } from "../static/duotone/u.js";
import { UserNinjaIconLight as UserNinjaIconLightSharp, UserNinjaIconRegular as UserNinjaIconRegularSharp, UserNinjaIconSolid as UserNinjaIconSolidSharp, UserNinjaIconThin as UserNinjaIconThinSharp } from "../static/sharp/u.js";
import { UserNinjaIconLight as UserNinjaIconLightSharpDuotone, UserNinjaIconRegular as UserNinjaIconRegularSharpDuotone, UserNinjaIconSolid as UserNinjaIconSolidSharpDuotone, UserNinjaIconThin as UserNinjaIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserNinjaIconLightClassic,
    "regular": UserNinjaIconRegularClassic,
    "solid": UserNinjaIconSolidClassic,
    "thin": UserNinjaIconThinClassic,
  },
  "duotone": {
    "default": UserNinjaIconDefaultDuotone,
    "light": UserNinjaIconLightDuotone,
    "regular": UserNinjaIconRegularDuotone,
    "thin": UserNinjaIconThinDuotone,
  },
  "sharp": {
    "light": UserNinjaIconLightSharp,
    "regular": UserNinjaIconRegularSharp,
    "solid": UserNinjaIconSolidSharp,
    "thin": UserNinjaIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserNinjaIconLightSharpDuotone,
    "regular": UserNinjaIconRegularSharpDuotone,
    "solid": UserNinjaIconSolidSharpDuotone,
    "thin": UserNinjaIconThinSharpDuotone,
  },
};

export const UserNinjaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
