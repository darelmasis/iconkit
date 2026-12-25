import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserMagnifyingGlassIconLight as UserMagnifyingGlassIconLightClassic, UserMagnifyingGlassIconRegular as UserMagnifyingGlassIconRegularClassic, UserMagnifyingGlassIconSolid as UserMagnifyingGlassIconSolidClassic, UserMagnifyingGlassIconThin as UserMagnifyingGlassIconThinClassic } from "../static/classic/u.js";
import { UserMagnifyingGlassIconDefault as UserMagnifyingGlassIconDefaultDuotone, UserMagnifyingGlassIconLight as UserMagnifyingGlassIconLightDuotone, UserMagnifyingGlassIconRegular as UserMagnifyingGlassIconRegularDuotone, UserMagnifyingGlassIconThin as UserMagnifyingGlassIconThinDuotone } from "../static/duotone/u.js";
import { UserMagnifyingGlassIconLight as UserMagnifyingGlassIconLightSharp, UserMagnifyingGlassIconRegular as UserMagnifyingGlassIconRegularSharp, UserMagnifyingGlassIconSolid as UserMagnifyingGlassIconSolidSharp, UserMagnifyingGlassIconThin as UserMagnifyingGlassIconThinSharp } from "../static/sharp/u.js";
import { UserMagnifyingGlassIconLight as UserMagnifyingGlassIconLightSharpDuotone, UserMagnifyingGlassIconRegular as UserMagnifyingGlassIconRegularSharpDuotone, UserMagnifyingGlassIconSolid as UserMagnifyingGlassIconSolidSharpDuotone, UserMagnifyingGlassIconThin as UserMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserMagnifyingGlassIconLightClassic,
    "regular": UserMagnifyingGlassIconRegularClassic,
    "solid": UserMagnifyingGlassIconSolidClassic,
    "thin": UserMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": UserMagnifyingGlassIconDefaultDuotone,
    "light": UserMagnifyingGlassIconLightDuotone,
    "regular": UserMagnifyingGlassIconRegularDuotone,
    "thin": UserMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": UserMagnifyingGlassIconLightSharp,
    "regular": UserMagnifyingGlassIconRegularSharp,
    "solid": UserMagnifyingGlassIconSolidSharp,
    "thin": UserMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserMagnifyingGlassIconLightSharpDuotone,
    "regular": UserMagnifyingGlassIconRegularSharpDuotone,
    "solid": UserMagnifyingGlassIconSolidSharpDuotone,
    "thin": UserMagnifyingGlassIconThinSharpDuotone,
  },
};

export const UserMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
